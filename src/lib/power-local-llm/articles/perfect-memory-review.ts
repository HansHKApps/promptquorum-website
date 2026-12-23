// Perfect Memory AI Review: Searchable Screen and Meeting Memory for Windows and Mac
// Slug: perfect-memory-review
// Companion to: anarlog-review, meetily-review, local-llm-voice-audio-compared
// Sources: perfectmemory.ai (home, /pricing, /pricing/pro-offline, /private-by-design, /mcp, /blog incl. the 8 and 11 Dec 2026 posts, /download, install guide,
// support pages on storage, CPU, screenshot frequency and legal compliance, /terms effective 2026-06-30, privacy policy last updated 2026-06-30), the GitHub Releases
// feed DariusKocar/PerfectMemoryMac-releases (stable v0.17.25 2026-10-17, beta v0.17.28 2026-12-22) and the Microsoft Store listing (package updated 2026-12-09),
// all read 2026-12-22 — no hands-on testing. No independent hands-on review found (EN/KO/JA/DE searches, 2026-12-22). Prices are the maker's USD figures,
// never converted. Last upstream update 2026-12-22 => no stale warning. Locale blocks written with docs/geo-translation.md applied.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-en.webp',
    title: 'Perfect Memory AI Review: Searchable Screen and Meeting Memory',
    seoTitle: 'Perfect Memory AI Review: Searchable Screen and Meetings',
    intro:
      'Perfect Memory AI is a Windows and Mac app from [Perfect Memory LLC](https://www.perfectmemory.ai) that, per its maker, records what appears on your screen and transcribes your meetings on your own machine, so you can search and ask about them later. Its AI answers are local only if you connect Ollama, LM Studio or Jan; otherwise they go through the maker\'s server. This review is based on the maker\'s website, terms, privacy policy, support pages, blog, Microsoft Store listing and release feed, read on 22 December 2026; PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'Perfect Memory AI review: per its maker, a Windows and Mac app that records screen and meetings locally. AI stays local only with Ollama, LM Studio or Jan.',
    twitterDescription:
      'Perfect Memory AI review: searchable screen and meeting memory for Windows and Mac. Per its maker, recording is local; AI answers only with Ollama, LM Studio or Jan.',
    audience:
      'People who want a searchable record of their screen and meetings and need to know which parts run locally, which parts reach the cloud and what the sources leave unconfirmed.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Perfect Memory AI review',
    targetKeywords: [
      'perfect memory ai review',
      'perfectmemory.ai',
      'local screen recording search',
      'ai meeting transcription windows mac',
      'rewind alternative windows',
      'ollama screen memory app',
      'mcp screen history claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AI is a Windows and Mac app that, per its maker, records your screen and meetings on your own computer to make them searchable; its newest build, a Mac beta, came out on 22 December 2026.** Its AI answers can run in the cloud.',
    quickAnswerTop: {
      en: {
        question: 'Is Perfect Memory AI a local LLM app?',
        answer:
          'Only if you set it up that way. Per the maker, recording, text recognition and speech recognition run on your computer, but the built-in AI sends your question through the maker\'s server to an AI provider; pointing the assistant at a model in Ollama, LM Studio or Jan keeps the answer local.',
        bullets: [
          'Screen history is read as text and can be searched by keyword or meaning.',
          'Meetings in Zoom, Google Meet, Teams, Slack, Webex and WhatsApp are transcribed.',
          'An assistant answers questions about what you saw, said or heard.',
          'An optional MCP connection lets Claude, ChatGPT or other MCP clients query your history.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Perfect Memory AI?', anchor: 'what-is-perfect-memory' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Local vs. Cloud: Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Disk, CPU and Language Figures', anchor: 'resources' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What Could Not Be Verified', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI is a closed-source desktop app that logs your screen and meetings on your computer and lets an AI assistant answer questions about them.',
          },
          {
            type: 'plain-terms',
            text: 'It keeps a searchable diary of what you have seen on screen and said in meetings; you choose whether the AI that reads that diary runs on your machine or in the cloud.',
          },
        ],
        items: [
          'Maintenance: per the maker\'s [release feed](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases), Mac beta 0.17.28 came out on 22 December 2026 and the latest stable Mac build, 0.17.25, on 17 October 2026, so no stale-project warning applies.',
          'Cost: per the [pricing pages](https://www.perfectmemory.ai/pricing), a free plan, Pro at $15 a month billed yearly, and a one-time Pro Offline plan at $79 for people who bring their own AI.',
          'Platforms: Windows 10 and 11, and macOS 14 or later on Apple silicon.',
          'Maker: Perfect Memory LLC, with no published source code; its [terms](https://www.perfectmemory.ai/terms) grant a licence "solely for your personal, non-commercial use".',
          'Integrations: an optional MCP connection with six tools for Claude, ChatGPT and other assistants, off by default.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the maker\'s website, terms, privacy policy, support pages, blog, Microsoft Store listing and release feed, read on 22 December 2026. PromptQuorum has not installed or benchmarked the app, so capture quality, search accuracy and local-model results are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'What Is Perfect Memory AI?',
        content: [
          '**Perfect Memory AI records your screen and your meetings on a Windows PC or Mac, reads the text on screen, and lets you search and question that history.** The maker, Perfect Memory LLC, calls it a way to ask about “anything you\'ve seen, said or heard”. It is sold in a free plan, a yearly Pro plan and a one-time Pro Offline plan.',
          'The Mac app is labelled new on the download page. The Windows app has its own download and a Microsoft Store listing. The maker also publishes comparison posts on its [blog](https://www.perfectmemory.ai/blog) against Microsoft Recall, Screenpipe, Rewind, Granola and ChatGPT Computer History; these are the maker\'s own views and were not evaluated here.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Perfect Memory AI is a double-click install on Windows and Mac; PromptQuorum found no Linux or web version listed on 22 December 2026.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'Windows', 'How to get it': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) or [MSI installer](https://www.perfectmemory.ai/download/windows); Windows 10 and 11' },
          { 'Option': 'macOS', 'How to get it': '[DMG download](https://www.perfectmemory.ai/download); macOS 14+, Apple silicon (M1 or newer)' },
          { 'Option': 'Free plan', 'How to get it': '$0; 10 AI assists and 30 AI meetings a month' },
          { 'Option': 'Pro', 'How to get it': '$15 a month, billed yearly' },
          { 'Option': 'Pro Offline', 'How to get it': '$79 one-time; bring your own AI' },
          { 'Option': 'Students', 'How to get it': '50% discount: message the maker' },
          { 'Option': 'Website', 'How to get it': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { 'Option': 'Privacy policy', 'How to get it': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { 'Option': 'Terms', 'How to get it': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { 'Option': 'Source code', 'How to get it': 'Not published' },
        ],
        note: 'Versions read on 22 December 2026: Mac stable 0.17.25 (published 17 October 2026) and Mac beta 0.17.28, a pre-release published on 22 December 2026, on the maker\'s [release feed](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28). For Windows, the [Microsoft Store listing](https://apps.microsoft.com/detail/xp9m33wlfs472f) shows a package update on 9 December 2026, a rating of 3.9 from 10 ratings and English as its only listed language; the MSI link now serves a folder named 4.5.135 (it was 4.0.187 on 30 October 2026), but the site does not say whether that is the app version. Prices are the maker\'s USD figures, read on 22 December 2026, and are not converted; a maker blog post gives Pro as $15 a month billed yearly or $19 billed monthly; the pricing page lists only the $15 with yearly billing. The release notes and blog also mention an iPhone app, but PromptQuorum found no App Store listing on 22 December 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**The steps follow the maker\'s install guide; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Run the Windows installer or open the Mac disk image and drag Perfect Memory into Applications.',
          },
          {
            title: 'Grant permissions',
            whyItMatters: 'On a Mac, allow Screen Recording first, because nothing is captured without it, then Microphone for meeting transcripts.',
          },
          {
            title: 'Pick your AI',
            whyItMatters: 'Use the built-in assistant, or connect Ollama, LM Studio or Jan if you want answers to stay on your computer. The maker\'s [blog post of 8 December 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) recommends a model of at least 8B parameters and says the assistant needs a signed-in account even with a local model.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s website or blog, read on 22 December 2026; none has been independently tested.**',
        ],
        items: [
          '**Screen history search.** Text on your screen is read and indexed, so you can search by keyword or meaning and filter by app, website and date.',
          '**Meeting transcripts.** The app recognises meetings in Zoom, Google Meet, Teams, Slack, Webex and WhatsApp, plus FaceTime on a Mac, and transcribes what you say and hear, with no bot joining the call. Per the [blog post of 11 December 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot), transcription uses Whisper on Windows and Parakeet on a Mac, the transcript separates you from the other people without naming them, and the audio is deleted once it is transcribed.',
          '**AI assistant.** Ask about what you saw, said or heard; paid plans add standup updates, one-on-one agenda suggestions, a daily brief and research summaries. The pricing page describes Pro as “unlimited everything with GPT-5.6”.',
          '**MCP tools.** Connected assistants can call six tools, search_history, get_moment, get_timeline, search_meetings, get_meeting and get_transcript, to read your history. The [MCP page](https://www.perfectmemory.ai/mcp) names Claude Desktop, Claude Code, ChatGPT and Codex CLI, and says any MCP client works.',
        ],
        note: 'The free plan includes unlimited search, recordings, transcripts and MCP calls; the limits apply to AI assists and AI meetings. Per the blog post of 8 December 2026, a local model counts toward those limits like any other model.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local vs. Cloud: Data Flow and Privacy',
        content: [
          '**Per the maker, screenshots, the text read from them and meeting transcripts are made and stored on your own computer, and it does not upload recordings.** The [privacy policy](https://www.perfectmemory.ai/privacy), dated 30 June 2026, says that by default no screenshots, video or audio leave the device. Usage analytics and crash reports can be switched off; the policy lists Vercel, AppCenter, Sentry, Fathom and Segment as analytics partners, and says data is stored in the United States.',
          '**AI answers are the hybrid part.** If you point the assistant at a model on your computer through Ollama, LM Studio or Jan, the maker says questions are answered there. With the built-in AI, your question and the parts of your history it needs go through the maker\'s server to the AI provider, which the policy names as OpenAI (the maker\'s Private by design page adds that it receives them without your account details); where that processing happens is not stated. The maker\'s blog says a count of AI requests, by kind and provider but not content, is also sent to its server.',
          'The Claude and ChatGPT connection is off until you turn it on. When an assistant asks, a cloud relay passes the request to your computer and the result back without keeping either; the content then reaches that assistant\'s provider under its own terms. You choose whether it can read screen history, meetings or both. The blog says the iPhone app reaches your history through the same relay.',
          'The maker says that on a Mac every screenshot is encrypted with AES-256 and the key sits in the Keychain; on Windows the database, including recognised text, is encrypted automatically and screenshots can be encrypted in Settings. The search index is not encrypted by the app, so it relies on FileVault or BitLocker. Recording pauses in private and incognito browser windows, apps such as a password manager can be excluded, and you can delete the last 15 minutes or everything.',
          'The [terms](https://www.perfectmemory.ai/terms), effective 30 June 2026, name Perfect Memory LLC at an address in Hillsboro, Oregon, are governed by Colorado law, require users to be 18 or older and provide for binding arbitration. On consent, the maker\'s [legal-compliance page](https://www.perfectmemory.ai/support/meetings/legal-compliance) says nobody in a call is told that it is being transcribed, suggests saying “I use a tool that takes notes for me”, and states that it is not legal advice. The page adds that about a dozen US states require everyone\'s agreement first.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s declarations, not audit results, and no source code is published. PromptQuorum has not inspected the app\'s network traffic. Recording screens and meetings can capture other people\'s information, so check consent rules for your situation; this is not legal advice.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'Disk, CPU and Language Figures',
        content: [
          '**Every figure below is the maker\'s own statement on its support pages or blog, read on 22 December 2026; PromptQuorum has not measured any of them.**',
        ],
        items: [
          '**Disk.** The [storage page](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) puts typical use at about 9 GB a month and says a 4K display takes about three times more.',
          '**CPU.** Per the [CPU page](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), text recognition takes about 7% of the CPU and the app uses at most one core.',
          '**Battery.** On battery power, processing of recorded data pauses; screenshots continue and are encrypted, but they are not searchable until processing resumes.',
          '**Screenshot rate.** The [support page](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) says screenshots are taken every 7 seconds on average, within a range of 0.6 seconds to 1 hour; the blog post of 8 December 2026 says every 15 seconds and on each app switch. PromptQuorum could not reconcile the two.',
          '**History kept.** The meeting-notes post says transcripts are kept for 3 months by default and that you can choose longer.',
          '**Languages.** For the Mac engine Parakeet, the post lists 25 European languages, including English, German, French, Spanish, Polish and Ukrainian; for Whisper on Windows it says “most widely spoken languages” without a list. The Microsoft Store listing shows English as its only language, and Japanese or Korean transcription is not named in anything PromptQuorum read.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who lose track of what they saw** and want one search box across their screen history.',
          '**Meeting-heavy workers** who want transcripts without a bot in the call.',
          '**Ollama, LM Studio or Jan users** who want a local model to answer questions about their own history.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What Could Not Be Verified',
        items: [
          '**Local-model results.** PromptQuorum did not run a local model with the app, so answer quality, speed and the hardware needed are unknown; the site states no system requirements beyond the operating system.',
          '**Security and audits.** No source code or independent audit is published. PromptQuorum read no statement of the country of incorporation, and where OpenAI processing takes place is not stated.',
          '**Windows version.** The MSI link served a folder named 4.5.135 on 22 December 2026, and the site does not say whether that is the app version. The Mac app carries early 0.x version numbers and recent pre-release builds.',
          '**Pro Offline scope.** The page lists a lifetime of updates and new features, but a second feature list on it is not labelled, so PromptQuorum could not tell whether those extras are included.',
          '**Capture quality and cost.** Text-recognition accuracy, meeting-transcript quality and the disk, CPU and battery figures above are untested.',
          '**Independent coverage.** PromptQuorum found no independent hands-on review on 22 December 2026. Searches in English, Korean, Japanese and German returned directory listings on ToolMage, INITE Atlas, EliteAI.tools and Product Hunt that repeat the maker\'s claims; several other directory sites refused automated access and were not read.',
          '**iPhone app.** The release notes and blog mention an iPhone app, but PromptQuorum found no App Store listing on 22 December 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Screenpipe](/power-local-llm/screenpipe-review)', 'Platforms': 'macOS, Windows, Linux', 'Price / license': 'Free on one device / source-available', 'Key difference': 'Records screen and audio locally; AI agents search it through a REST API and MCP' },
          { 'App': '[Dayflow](/power-local-llm/dayflow-review)', 'Platforms': 'macOS', 'Price / license': 'Free plan, Pro $20 a month / MIT', 'Key difference': 'Turns screenshots into a workday timeline; analysis with Ollama, LM Studio or your own API key' },
          { 'App': '[Anarlog](/power-local-llm/anarlog-review)', 'Platforms': 'macOS, Windows, Linux', 'Price / license': 'Free plan / MIT', 'Key difference': 'Open-source, bot-free meeting notepad that records on your device; local or cloud AI' },
          { 'App': '[Meetily](/power-local-llm/meetily-review)', 'Platforms': 'Windows, macOS', 'Price / license': 'Free Community Edition / MIT', 'Key difference': 'Self-hosted meeting notetaker; local transcription, summaries via Ollama' },
        ],
        note: 'The rows come from the linked PromptQuorum reviews; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use it without sending data to OpenAI?',
            a: 'Yes, per the maker: point the assistant at a model running on your own computer. You then need hardware that can run that model, and PromptQuorum has not tested the result.',
          },
          {
            q: 'What does the $79 Pro Offline plan buy?',
            a: 'The pricing page describes it as a one-time payment that requires your own AI and lists a lifetime of updates and new features. A second feature list on that page is not labelled, so PromptQuorum could not tell whether those extras are included.',
          },
          {
            q: 'Can I delete what it recorded?',
            a: 'The maker says you can delete the last 15 minutes or everything in a couple of clicks, and exclude apps from recording. Whether the search index is cleared with it is not stated.',
          },
          {
            q: 'How much disk space does it use?',
            a: 'The maker\'s storage page, read on 22 December 2026, says about 9 GB a month in typical use and about three times that on a 4K display. PromptQuorum has not measured it.',
          },
          {
            q: 'Will other people in a meeting know it is transcribing?',
            a: 'The maker\'s legal-compliance page says nobody is told: the app adds no guest and no recording banner. It suggests telling people at the start of the call and says it is not legal advice; consent rules differ by place.',
          },
          {
            q: 'Which languages does meeting transcription cover?',
            a: 'Per the maker\'s blog post of 11 December 2026, the Mac engine covers 25 European languages, including English, German, French, Spanish, Polish and Ukrainian, and Whisper on Windows covers “most widely spoken languages” without a list. The Microsoft Store listing shows English only, and PromptQuorum read nothing that names Japanese or Korean.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Perfect Memory AI is an actively updated way to get a searchable record of your screen and meetings on Windows and Mac, with a free plan to try and a documented route to local AI through Ollama, LM Studio or Jan. Against that, the default AI path goes through the maker\'s server to OpenAI per the privacy policy, the code is closed, the terms grant a personal, non-commercial licence, no Windows app version is stated, PromptQuorum found no independent hands-on review, and none of the privacy, accuracy or resource claims could be checked here. It suits people who are prepared to connect their own local model and test the free plan first; anyone who handles confidential material should read the privacy policy and the encryption notes before recording.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Perfect Memory AI website](https://www.perfectmemory.ai), its [MCP page](https://www.perfectmemory.ai/mcp) and [blog](https://www.perfectmemory.ai/blog) — features and comparison posts, read on 22 December 2026.',
          '[Pricing](https://www.perfectmemory.ai/pricing) and [Pro Offline pricing](https://www.perfectmemory.ai/pricing/pro-offline) — plans and one-time payment, read on 22 December 2026.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — local AI, encryption and recording controls, read on 22 December 2026.',
          '[Privacy policy](https://www.perfectmemory.ai/privacy) (dated 30 June 2026) and [terms](https://www.perfectmemory.ai/terms) (effective 30 June 2026) — data collection, third parties, licence and governing law, read on 22 December 2026.',
          'Support pages on [storage](https://www.perfectmemory.ai/support/storage-resources/storage-requirements), [CPU use](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), [screenshot frequency](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) and [legal compliance](https://www.perfectmemory.ai/support/meetings/legal-compliance) — resource figures and consent notes, read on 22 December 2026.',
          'Maker blog posts of [8 December 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) (local models) and [11 December 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) (meeting notes) — read on 22 December 2026.',
          '[Download page](https://www.perfectmemory.ai/download) and [install guide](https://www.perfectmemory.ai/support/getting-started/how-to-install) — platforms and requirements, read on 22 December 2026.',
          '[Mac release feed](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — versions 0.17.25 and 0.17.28 and their dates, read on 22 December 2026; [Microsoft Store listing](https://apps.microsoft.com/detail/xp9m33wlfs472f) — package update, rating and language, read on 22 December 2026.',
          'Third-party listings, none hands-on: [ToolMage](https://www.toolmage.com/en/tool/perfect-memory-ai/), [INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) and [EliteAI.tools](https://eliteai.tools/tool/perfect-memory), read on 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Screenpipe Review](/power-local-llm/screenpipe-review) — a screen and audio memory app with an MCP server for AI agents.',
          '[Anarlog Review](/power-local-llm/anarlog-review) — an open-source meeting notepad with a local or cloud AI choice.',
          '[Meetily Review](/power-local-llm/meetily-review) — a self-hosted meeting notetaker with local summaries.',
          '[Voice and Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — the category comparison for transcription tools.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          '[Dayflow Review](/power-local-llm/dayflow-review) — a Mac app with a free tier that turns screenshots into a workday timeline, with analysis on Ollama, LM Studio or your own API key.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Perfect Memory AI Review: Searchable Screen and Meeting Memory',
      description:
        'Perfect Memory AI review: a Windows and Mac app that records your screen and meetings on your machine. Plans, requirements, data flow, local LLM options and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/perfect-memory-review',
      inLanguage: 'en',
      datePublished: '2026-10-30',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'People evaluating a searchable screen and meeting memory app' },
      about: [
        { '@type': 'Thing', name: 'Perfect Memory AI' },
        { '@type': 'Thing', name: 'Screen history search' },
        { '@type': 'Thing', name: 'Meeting transcription' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/perfect-memory-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Perfect Memory AI Review', item: 'https://www.promptquorum.com/power-local-llm/perfect-memory-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-de.webp',
    title: 'Perfect Memory AI Rezension: durchsuchbares Bildschirm- und Meeting-Gedächtnis',
    seoTitle: 'Perfect Memory AI Rezension: Bildschirm & Meetings suchen',
    intro:
      'Perfect Memory AI ist eine Windows- und Mac-App von [Perfect Memory LLC](https://www.perfectmemory.ai), die laut Hersteller auf Ihrem eigenen Rechner aufzeichnet, was auf dem Bildschirm erscheint, und Ihre Meetings transkribiert, damit Sie später darin suchen und Fragen dazu stellen können. Die KI-Antworten bleiben nur lokal, wenn Sie Ollama, LM Studio oder Jan anbinden; sonst laufen sie über den Server des Herstellers. Diese Rezension stützt sich auf Website, Nutzungsbedingungen, Datenschutzerklärung, Support-Seiten, Blog, Microsoft-Store-Eintrag und Release-Feed des Herstellers, gelesen am 22. Dezember 2026; PromptQuorum hat die App nicht praktisch getestet.',
    metaDescription:
      'Perfect Memory AI Rezension: laut Hersteller zeichnet die Windows- und Mac-App Bildschirm und Meetings auf. KI lokal nur mit Ollama, LM Studio oder Jan.',
    twitterDescription:
      'Perfect Memory AI Rezension: durchsuchbares Bildschirm- und Meeting-Gedächtnis für Windows und Mac. Laut Hersteller lokal aufgezeichnet; KI nur mit Ollama, LM Studio oder Jan lokal.',
    audience:
      'Menschen, die ein durchsuchbares Protokoll ihres Bildschirms und ihrer Meetings wollen und wissen müssen, was lokal läuft, was in die Cloud gelangt und was die Quellen offenlassen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Perfect Memory AI Rezension',
    targetKeywords: [
      'perfect memory ai rezension',
      'perfectmemory.ai',
      'bildschirmaufzeichnung lokal durchsuchen',
      'ki meeting transkription windows mac',
      'rewind alternative windows',
      'ollama bildschirm gedächtnis app',
      'mcp bildschirmverlauf claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AI ist eine Windows- und Mac-App, die laut Hersteller Ihren Bildschirm und Ihre Meetings auf dem eigenen Rechner aufzeichnet, damit sie durchsuchbar werden; der neueste Build, eine Mac-Beta, erschien am 22. Dezember 2026.** Die KI-Antworten können in der Cloud laufen.',
    quickAnswerTop: {
      de: {
        question: 'Ist Perfect Memory AI eine App mit lokalem LLM?',
        answer:
          'Nur wenn Sie sie so einrichten. Laut Hersteller laufen Aufzeichnung, Texterkennung und Spracherkennung auf Ihrem Rechner, doch die eingebaute KI sendet Ihre Frage über den Server des Herstellers an einen KI-Anbieter; zeigt der Assistent auf ein Modell in Ollama, LM Studio oder Jan, bleibt die Antwort lokal.',
        bullets: [
          'Der Bildschirmverlauf wird als Text gelesen und lässt sich nach Stichwort oder Bedeutung durchsuchen.',
          'Meetings in Zoom, Google Meet, Teams, Slack, Webex und WhatsApp werden transkribiert.',
          'Ein Assistent beantwortet Fragen dazu, was Sie gesehen, gesagt oder gehört haben.',
          'Eine optionale MCP-Verbindung lässt Claude, ChatGPT oder andere MCP-Clients Ihren Verlauf abfragen.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Perfect Memory AI?', anchor: 'what-is-perfect-memory' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Lokal oder Cloud: Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Speicher, CPU und Sprachen', anchor: 'resources' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Nicht überprüfbare Punkte', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI ist eine Closed-Source-App für Windows und Mac, die Ihren Bildschirm und Ihre Meetings auf Ihrem Rechner aufzeichnet und einen KI-Assistenten Fragen dazu beantworten lässt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie führt ein durchsuchbares Tagebuch dessen, was Sie auf dem Bildschirm gesehen und in Meetings gesagt haben; Sie entscheiden, ob die KI, die dieses Tagebuch liest, auf Ihrem Rechner oder in der Cloud läuft.',
          },
        ],
        items: [
          'Pflege: Laut [Release-Feed](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) des Herstellers erschien die Mac-Beta 0.17.28 am 22. Dezember 2026 und der aktuelle stabile Mac-Build 0.17.25 am 17. Oktober 2026; eine Warnung vor einem veralteten Projekt entfällt daher.',
          'Kosten laut den [Preisseiten](https://www.perfectmemory.ai/pricing): ein kostenloser Tarif, Pro für $15 im Monat bei jährlicher Abrechnung und das einmalige Pro Offline für $79 für alle, die ihre eigene KI mitbringen.',
          'Plattformen: Windows 10 und 11 sowie macOS 14 oder neuer auf Apple Silicon.',
          'Hersteller: Perfect Memory LLC, ohne veröffentlichten Quellcode; die [Nutzungsbedingungen](https://www.perfectmemory.ai/terms) gewähren eine Lizenz „ausschließlich für Ihre persönliche, nicht kommerzielle Nutzung“.',
          'Integrationen: eine optionale MCP-Verbindung mit sechs Tools für Claude, ChatGPT und andere Assistenten, standardmäßig aus.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf Website, Nutzungsbedingungen, Datenschutzerklärung, Support-Seiten, Blog, Microsoft-Store-Eintrag und Release-Feed des Herstellers, gelesen am 22. Dezember 2026. PromptQuorum hat die App weder installiert noch gemessen; Aufnahmequalität, Suchgenauigkeit und Ergebnisse mit lokalen Modellen sind daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'Was ist Perfect Memory AI?',
        content: [
          '**Perfect Memory AI zeichnet Ihren Bildschirm und Ihre Meetings auf einem Windows-PC oder Mac auf, liest den Text auf dem Bildschirm und lässt Sie diesen Verlauf durchsuchen und befragen.** Der Hersteller Perfect Memory LLC beschreibt es als Möglichkeit, nach „allem, was Sie gesehen, gesagt oder gehört haben“ zu fragen. Es gibt einen kostenlosen Tarif, einen jährlichen Pro-Tarif und einen einmaligen Pro-Offline-Tarif.',
          'Auf der Download-Seite ist die Mac-App als neu gekennzeichnet. Die Windows-App hat einen eigenen Download und einen Eintrag im Microsoft Store. Im [Blog](https://www.perfectmemory.ai/blog) veröffentlicht der Hersteller außerdem Vergleichsbeiträge zu Microsoft Recall, Screenpipe, Rewind, Granola und ChatGPT Computer History; das sind eigene Einschätzungen des Herstellers und wurden hier nicht bewertet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Perfect Memory AI wird unter Windows und Mac per Doppelklick installiert; PromptQuorum fand am 22. Dezember 2026 keine Linux- oder Web-Version aufgeführt.**',
        ],
        columns: ['Option', 'So erhalten Sie sie'],
        rows: [
          { 'Option': 'Windows', 'So erhalten Sie sie': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) oder [MSI-Installer](https://www.perfectmemory.ai/download/windows); Windows 10 und 11' },
          { 'Option': 'macOS', 'So erhalten Sie sie': '[DMG-Download](https://www.perfectmemory.ai/download); macOS 14+, Apple Silicon (M1 oder neuer)' },
          { 'Option': 'Gratis-Tarif', 'So erhalten Sie sie': '$0; 10 KI-Hilfen und 30 KI-Meetings pro Monat' },
          { 'Option': 'Pro', 'So erhalten Sie sie': '$15 pro Monat, jährlich abgerechnet' },
          { 'Option': 'Pro Offline', 'So erhalten Sie sie': '$79 einmalig; eigene KI mitbringen' },
          { 'Option': 'Studierende', 'So erhalten Sie sie': '50 % Rabatt: Hersteller anschreiben' },
          { 'Option': 'Website', 'So erhalten Sie sie': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { 'Option': 'Datenschutzerklärung', 'So erhalten Sie sie': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { 'Option': 'Nutzungsbedingungen', 'So erhalten Sie sie': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { 'Option': 'Quellcode', 'So erhalten Sie sie': 'Nicht veröffentlicht' },
        ],
        note: 'Am 22. Dezember 2026 gelesene Versionen: stabiler Mac-Build 0.17.25 (veröffentlicht am 17. Oktober 2026) und Mac-Beta 0.17.28, ein Pre-Release vom 22. Dezember 2026, im [Release-Feed](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28) des Herstellers. Für Windows zeigt der [Microsoft-Store-Eintrag](https://apps.microsoft.com/detail/xp9m33wlfs472f) ein Paket-Update vom 9. Dezember 2026, eine Bewertung von 3,9 aus 10 Bewertungen und Englisch als einzige aufgeführte Sprache; der MSI-Link liefert jetzt einen Ordner namens 4.5.135 (am 30. Oktober 2026 war es 4.0.187), doch die Seite sagt nicht, ob das die App-Version ist. Preise sind die US-Dollar-Angaben des Herstellers, gelesen am 22. Dezember 2026, und wurden nicht umgerechnet; ein Blogbeitrag des Herstellers nennt Pro mit $15 im Monat bei jährlicher oder $19 bei monatlicher Abrechnung; die Preisseite führt nur die $15 bei jährlicher Abrechnung auf. Release-Notes und Blog erwähnen auch eine iPhone-App, doch PromptQuorum fand am 22. Dezember 2026 keinen App-Store-Eintrag.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der Installationsanleitung des Herstellers; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Starten Sie den Windows-Installer oder öffnen Sie das Mac-Disk-Image und ziehen Sie Perfect Memory in den Ordner „Programme“.',
          },
          {
            title: 'Berechtigungen erteilen',
            whyItMatters: 'Erlauben Sie am Mac zuerst die Bildschirmaufnahme, denn ohne sie wird nichts erfasst, danach das Mikrofon für Meeting-Transkripte.',
          },
          {
            title: 'KI auswählen',
            whyItMatters: 'Nutzen Sie den eingebauten Assistenten oder binden Sie Ollama, LM Studio oder Jan an, wenn die Antworten auf Ihrem Rechner bleiben sollen. Der [Blogbeitrag des Herstellers vom 8. Dezember 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) empfiehlt ein Modell mit mindestens 8 Mrd. Parametern und nennt auch mit lokalem Modell ein angemeldetes Konto als Voraussetzung für den Assistenten.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von Website oder Blog des Herstellers, gelesen am 22. Dezember 2026; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Suche im Bildschirmverlauf.** Der Text auf Ihrem Bildschirm wird gelesen und indexiert, sodass Sie nach Stichwort oder Bedeutung suchen und nach App, Website und Datum filtern können.',
          '**Meeting-Transkripte.** Die App erkennt Meetings in Zoom, Google Meet, Teams, Slack, Webex und WhatsApp, auf dem Mac auch FaceTime, und transkribiert, was Sie sagen und hören, ohne dass ein Bot dem Anruf beitritt. Laut [Blogbeitrag vom 11. Dezember 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) nutzt die Transkription unter Windows Whisper und auf dem Mac Parakeet, das Transkript trennt Sie von den anderen, ohne diese zu benennen, und das Audio wird nach der Transkription gelöscht.',
          '**KI-Assistent.** Fragen zu dem, was Sie gesehen, gesagt oder gehört haben; die Bezahltarife ergänzen Standup-Updates, Agenda-Vorschläge für Einzelgespräche, einen Tagesüberblick und Recherche-Zusammenfassungen. Die Preisseite beschreibt Pro als „unlimited everything with GPT-5.6“.',
          '**MCP-Tools.** Angebundene Assistenten können sechs Tools aufrufen, search_history, get_moment, get_timeline, search_meetings, get_meeting und get_transcript, um Ihren Verlauf zu lesen. Die [MCP-Seite](https://www.perfectmemory.ai/mcp) nennt Claude Desktop, Claude Code, ChatGPT und Codex CLI und sagt, jeder MCP-Client funktioniere.',
        ],
        note: 'Der Gratis-Tarif enthält unbegrenzte Suche, Aufzeichnungen, Transkripte und MCP-Aufrufe; die Limits gelten für KI-Hilfen und KI-Meetings. Laut Blogbeitrag vom 8. Dezember 2026 zählt ein lokales Modell wie jedes andere auf diese Limits.',
      },
      privacy: {
        id: 'privacy',
        title: 'Lokal oder Cloud: Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller entstehen und liegen Screenshots, der daraus gelesene Text und Meeting-Transkripte auf Ihrem eigenen Rechner, und er lädt keine Aufnahmen hoch.** Die [Datenschutzerklärung](https://www.perfectmemory.ai/privacy), vom 30. Juni 2026, sagt, dass standardmäßig keine Screenshots, Videos oder Audiodaten das Gerät verlassen. Nutzungsanalysen und Absturzberichte lassen sich abschalten; die Erklärung nennt Vercel, AppCenter, Sentry, Fathom und Segment als Analysepartner und sagt, die Daten würden in den USA gespeichert.',
          '**Die KI-Antworten sind der hybride Teil.** Zeigen Sie den Assistenten über Ollama, LM Studio oder Jan auf ein Modell auf Ihrem Rechner, werden Fragen laut Hersteller dort beantwortet. Bei der eingebauten KI laufen Ihre Frage und die nötigen Teile Ihres Verlaufs über den Server des Herstellers zum KI-Anbieter, den die Erklärung als OpenAI nennt (laut Seite „Private by design“ des Herstellers ohne Ihre Kontodaten); wo diese Verarbeitung stattfindet, steht dort nicht. Laut Blog des Herstellers wird zudem die Anzahl der KI-Anfragen, nach Art und Anbieter, aber ohne Inhalt, an seinen Server gesendet.',
          'Die Verbindung zu Claude und ChatGPT ist aus, bis Sie sie einschalten. Fragt ein Assistent an, reicht ein Cloud-Relay die Anfrage an Ihren Rechner und das Ergebnis zurück, ohne beides zu speichern; die Inhalte gelangen dann nach dessen eigenen Bedingungen zum Anbieter des Assistenten. Sie legen fest, ob er Bildschirmverlauf, Meetings oder beides lesen darf. Laut Blog erreicht die iPhone-App Ihren Verlauf über dasselbe Relay.',
          'Laut Hersteller wird am Mac jeder Screenshot mit AES-256 verschlüsselt, der Schlüssel liegt im Schlüsselbund; unter Windows wird die Datenbank samt erkanntem Text automatisch verschlüsselt, Screenshots lassen sich in den Einstellungen verschlüsseln. Der Suchindex wird von der App nicht verschlüsselt und verlässt sich auf FileVault oder BitLocker. In privaten Browserfenstern pausiert die Aufzeichnung, Apps wie ein Passwortmanager lassen sich ausschließen, und Sie können die letzten 15 Minuten oder alles löschen.',
          'Die [Nutzungsbedingungen](https://www.perfectmemory.ai/terms), gültig ab 30. Juni 2026, nennen Perfect Memory LLC mit einer Adresse in Hillsboro, Oregon, unterliegen dem Recht von Colorado, verlangen ein Mindestalter von 18 Jahren und sehen ein verbindliches Schiedsverfahren vor. Zur Einwilligung sagt die [Seite des Herstellers zur Rechtslage](https://www.perfectmemory.ai/support/meetings/legal-compliance), dass niemand im Gespräch erfährt, dass transkribiert wird; sie empfiehlt den Satz „Ich nutze ein Tool, das für mich Notizen macht“ und betont, dass sie keine Rechtsberatung ist. Die Seite fügt hinzu, dass etwa ein Dutzend US-Bundesstaaten zuerst die Zustimmung aller verlangen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers, keine Prüfergebnisse, und Quellcode ist nicht veröffentlicht. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. Wer Bildschirme und Meetings aufzeichnet, erfasst möglicherweise Informationen anderer Personen; prüfen Sie die Einwilligungsregeln für Ihren Fall. Das ist keine Rechtsberatung.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'Speicher, CPU und Sprachen',
        content: [
          '**Jede Angabe unten ist eine eigene Aussage des Herstellers auf Support-Seiten oder im Blog, gelesen am 22. Dezember 2026; PromptQuorum hat keine davon gemessen.**',
        ],
        items: [
          '**Speicherplatz.** Die [Speicher-Seite](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) nennt typisch etwa 9 GB im Monat und sagt, ein 4K-Bildschirm brauche etwa dreimal so viel.',
          '**CPU.** Laut [CPU-Seite](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization) beansprucht die Texterkennung etwa 7 % der CPU, und die App nutzt höchstens einen Kern.',
          '**Akku.** Im Akkubetrieb pausiert die Verarbeitung der aufgezeichneten Daten; Screenshots laufen weiter und werden verschlüsselt, sind aber erst nach Wiederaufnahme der Verarbeitung durchsuchbar.',
          '**Screenshot-Takt.** Die [Support-Seite](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) nennt im Schnitt alle 7 Sekunden bei einer Spanne von 0,6 Sekunden bis 1 Stunde; der Blogbeitrag vom 8. Dezember 2026 nennt alle 15 Sekunden und bei jedem App-Wechsel. PromptQuorum konnte beides nicht in Einklang bringen.',
          '**Aufbewahrung.** Laut Meeting-Beitrag bleiben Transkripte standardmäßig 3 Monate erhalten; Sie können eine längere Dauer wählen.',
          '**Sprachen.** Für die Mac-Engine Parakeet nennt der Beitrag 25 europäische Sprachen, darunter Englisch, Deutsch, Französisch, Spanisch, Polnisch und Ukrainisch; für Whisper unter Windows steht dort „die meistgesprochenen Sprachen“ ohne Liste. Der Microsoft-Store-Eintrag zeigt Englisch als einzige Sprache.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die den Überblick über Gesehenes verlieren** und ein Suchfeld für ihren gesamten Bildschirmverlauf wollen.',
          '**Beschäftigte mit vielen Meetings**, die Transkripte ohne Bot im Gespräch möchten.',
          '**Nutzer von Ollama, LM Studio oder Jan**, die ein lokales Modell Fragen zum eigenen Verlauf beantworten lassen wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Nicht überprüfbare Punkte',
        items: [
          '**Ergebnisse mit lokalen Modellen.** PromptQuorum hat kein lokales Modell mit der App betrieben; Antwortqualität, Tempo und nötige Hardware sind unbekannt, und die Website nennt außer dem Betriebssystem keine Systemanforderungen.',
          '**Sicherheit und Audits.** Es sind weder Quellcode noch ein unabhängiges Audit veröffentlicht. PromptQuorum las keine Angabe zum Land der Gründung, und wo die OpenAI-Verarbeitung stattfindet, steht nirgends.',
          '**Windows-Version.** Der MSI-Link lieferte am 22. Dezember 2026 einen Ordner namens 4.5.135; die Seite sagt nicht, ob das die App-Version ist. Die Mac-App trägt frühe 0.x-Versionsnummern und aktuelle Pre-Release-Builds.',
          '**Umfang von Pro Offline.** Die Seite nennt lebenslange Updates und neue Funktionen, doch eine zweite Funktionsliste ist nicht beschriftet, sodass PromptQuorum nicht erkennen konnte, ob diese Extras enthalten sind.',
          '**Aufnahmequalität und Aufwand.** Genauigkeit der Texterkennung, Qualität der Meeting-Transkripte sowie die Angaben zu Speicher, CPU und Akku sind ungetestet.',
          '**Unabhängige Berichte.** PromptQuorum fand am 22. Dezember 2026 keine unabhängige praktische Rezension. Suchen auf Englisch, Koreanisch, Japanisch und Deutsch lieferten Verzeichniseinträge bei ToolMage, INITE Atlas, EliteAI.tools und Product Hunt, die die Angaben des Herstellers wiederholen; mehrere andere Verzeichnisse verweigerten den automatisierten Zugriff und wurden nicht gelesen.',
          '**iPhone-App.** Release-Notes und Blog erwähnen eine iPhone-App, doch PromptQuorum fand am 22. Dezember 2026 keinen App-Store-Eintrag.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          { 'App': '[Screenpipe](/de/power-local-llm/screenpipe-review)', 'Plattformen': 'macOS, Windows, Linux', 'Preis / Lizenz': 'Gratis auf einem Gerät / Source-available', 'Wesentlicher Unterschied': 'Zeichnet Bildschirm und Audio lokal auf; KI-Agenten durchsuchen sie per REST-API und MCP' },
          { 'App': '[Dayflow](/de/power-local-llm/dayflow-review)', 'Plattformen': 'macOS', 'Preis / Lizenz': 'Gratis-Tarif, Pro $20 im Monat / MIT', 'Wesentlicher Unterschied': 'Macht aus Screenshots eine Arbeitstag-Zeitleiste; Analyse mit Ollama, LM Studio oder eigenem API-Schlüssel' },
          { 'App': '[Anarlog](/de/power-local-llm/anarlog-review)', 'Plattformen': 'macOS, Windows, Linux', 'Preis / Lizenz': 'Gratis-Tarif / MIT', 'Wesentlicher Unterschied': 'Quelloffenes Meeting-Notizbuch ohne Bot, das auf Ihrem Gerät aufnimmt; lokale oder Cloud-KI' },
          { 'App': '[Meetily](/de/power-local-llm/meetily-review)', 'Plattformen': 'Windows, macOS', 'Preis / Lizenz': 'Kostenlose Community Edition / MIT', 'Wesentlicher Unterschied': 'Selbst gehosteter Meeting-Notizer; lokale Transkription, Zusammenfassungen über Ollama' },
        ],
        note: 'Die Zeilen stammen aus den verlinkten PromptQuorum-Rezensionen; prüfen Sie aktuellen Preis, Lizenz und Plattformen im jeweiligen Eintrag der App.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich sie nutzen, ohne Daten an OpenAI zu senden?',
            a: 'Ja, laut Hersteller: Richten Sie den Assistenten auf ein Modell, das auf Ihrem eigenen Rechner läuft. Dafür brauchen Sie Hardware, die dieses Modell ausführen kann, und PromptQuorum hat das Ergebnis nicht getestet.',
          },
          {
            q: 'Was bekomme ich für $79 bei Pro Offline?',
            a: 'Die Preisseite beschreibt es als Einmalzahlung, die eine eigene KI voraussetzt, und nennt lebenslange Updates und neue Funktionen. Eine zweite Funktionsliste auf der Seite ist nicht beschriftet, sodass PromptQuorum nicht erkennen konnte, ob diese Extras enthalten sind.',
          },
          {
            q: 'Kann ich Aufgezeichnetes löschen?',
            a: 'Laut Hersteller lassen sich die letzten 15 Minuten oder alles mit wenigen Klicks löschen, und Apps können von der Aufzeichnung ausgenommen werden. Ob dabei auch der Suchindex geleert wird, ist nicht angegeben.',
          },
          {
            q: 'Wie viel Speicherplatz braucht es?',
            a: 'Die Speicher-Seite des Herstellers, gelesen am 22. Dezember 2026, nennt etwa 9 GB im Monat bei typischer Nutzung und etwa das Dreifache bei einem 4K-Bildschirm. PromptQuorum hat das nicht gemessen.',
          },
          {
            q: 'Erfahren andere im Meeting, dass transkribiert wird?',
            a: 'Laut der Rechtsseite des Herstellers erfährt niemand davon: Die App fügt keinen Gast und kein Aufnahmebanner hinzu. Sie empfiehlt, zu Beginn des Gesprächs Bescheid zu sagen, und betont, dass sie keine Rechtsberatung ist; die Einwilligungsregeln unterscheiden sich je nach Ort.',
          },
          {
            q: 'Welche Sprachen deckt die Meeting-Transkription ab?',
            a: 'Laut Blogbeitrag des Herstellers vom 11. Dezember 2026 deckt die Mac-Engine 25 europäische Sprachen ab, darunter Englisch, Deutsch, Französisch, Spanisch, Polnisch und Ukrainisch; Whisper unter Windows deckt „die meistgesprochenen Sprachen“ ab, ohne Liste. Der Microsoft-Store-Eintrag zeigt nur Englisch.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Perfect Memory AI ist eine aktiv gepflegte Möglichkeit, Bildschirm und Meetings unter Windows und Mac durchsuchbar festzuhalten, mit kostenlosem Tarif zum Ausprobieren und einem dokumentierten Weg zu lokaler KI über Ollama, LM Studio oder Jan. Dagegen läuft der Standardweg der KI laut Datenschutzerklärung über den Server des Herstellers zu OpenAI, der Code ist geschlossen, die Nutzungsbedingungen gewähren eine persönliche, nicht kommerzielle Lizenz, eine Windows-App-Version wird nicht genannt, PromptQuorum fand keine unabhängige praktische Rezension, und keine Angabe zu Datenschutz, Genauigkeit oder Ressourcenbedarf ließ sich hier prüfen. Geeignet ist die App für alle, die ein eigenes lokales Modell anbinden und zuerst den kostenlosen Tarif testen; wer vertrauliche Inhalte verarbeitet, sollte vor der Aufzeichnung Datenschutzerklärung und Verschlüsselungshinweise lesen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Perfect Memory AI](https://www.perfectmemory.ai), [MCP-Seite](https://www.perfectmemory.ai/mcp) und [Blog](https://www.perfectmemory.ai/blog) — Funktionen und Vergleichsbeiträge, gelesen am 22. Dezember 2026.',
          '[Preise](https://www.perfectmemory.ai/pricing) und [Preise von Pro Offline](https://www.perfectmemory.ai/pricing/pro-offline) — Tarife und Einmalzahlung, gelesen am 22. Dezember 2026.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — lokale KI, Verschlüsselung und Aufnahmesteuerung, gelesen am 22. Dezember 2026.',
          '[Datenschutzerklärung](https://www.perfectmemory.ai/privacy) (vom 30. Juni 2026) und [Nutzungsbedingungen](https://www.perfectmemory.ai/terms) (gültig ab 30. Juni 2026) — Datenerhebung, Dritte, Lizenz und anwendbares Recht, gelesen am 22. Dezember 2026.',
          'Support-Seiten zu [Speicher](https://www.perfectmemory.ai/support/storage-resources/storage-requirements), [CPU-Nutzung](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), [Screenshot-Häufigkeit](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) und [Rechtslage](https://www.perfectmemory.ai/support/meetings/legal-compliance) — Ressourcenangaben und Hinweise zur Einwilligung, gelesen am 22. Dezember 2026.',
          'Blogbeiträge des Herstellers vom [8. Dezember 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) (lokale Modelle) und [11. Dezember 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) (Meeting-Notizen) — gelesen am 22. Dezember 2026.',
          '[Download-Seite](https://www.perfectmemory.ai/download) und [Installationsanleitung](https://www.perfectmemory.ai/support/getting-started/how-to-install) — Plattformen und Anforderungen, gelesen am 22. Dezember 2026.',
          '[Mac-Release-Feed](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — Versionen 0.17.25 und 0.17.28 samt Datum, gelesen am 22. Dezember 2026; [Microsoft-Store-Eintrag](https://apps.microsoft.com/detail/xp9m33wlfs472f) — Paket-Update, Bewertung und Sprache, gelesen am 22. Dezember 2026.',
          'Verzeichniseinträge Dritter, keine praktischen Tests: [ToolMage](https://www.toolmage.com/de/tool/perfect-memory-ai/), [INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) und [EliteAI.tools](https://eliteai.tools/tool/perfect-memory), gelesen am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Screenpipe Rezension](/de/power-local-llm/screenpipe-review) — eine App für Bildschirm- und Audio-Gedächtnis mit MCP-Server für KI-Agenten.',
          '[Anarlog-Rezension](/de/power-local-llm/anarlog-review) — ein quelloffenes Meeting-Notizbuch mit lokaler oder Cloud-KI zur Wahl.',
          '[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein selbst gehosteter Meeting-Notizer mit lokalen Zusammenfassungen.',
          '[Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — der Kategorievergleich für Transkriptionswerkzeuge.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
          '[Dayflow Rezension](/de/power-local-llm/dayflow-review) — eine Mac-App mit kostenlosem Tarif, die Screenshots in eine Arbeitstag-Zeitleiste verwandelt, mit Analyse über Ollama, LM Studio oder Ihren eigenen API-Schlüssel.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-es.webp',
    title: 'Reseña de Perfect Memory AI: memoria de pantalla y reuniones con búsqueda',
    seoTitle: 'Reseña de Perfect Memory AI: pantalla y reuniones',
    intro:
      'Perfect Memory AI es una app para Windows y Mac de [Perfect Memory LLC](https://www.perfectmemory.ai) que, según su fabricante, registra lo que aparece en tu pantalla y transcribe tus reuniones en tu propio equipo, para que luego puedas buscar y preguntar sobre ellas. Sus respuestas de IA solo son locales si conectas Ollama, LM Studio o Jan; si no, pasan por el servidor del fabricante. Esta reseña se basa en el sitio web, los términos, la política de privacidad, las páginas de soporte, el blog, la ficha de Microsoft Store y el feed de versiones del fabricante, leídos el 22 de diciembre de 2026; PromptQuorum no ha probado la app en la práctica.',
    metaDescription:
      'Reseña de Perfect Memory AI: según su fabricante, app para Windows y Mac que graba pantalla y reuniones. IA local solo con Ollama, LM Studio o Jan.',
    twitterDescription:
      'Reseña de Perfect Memory AI: memoria de pantalla y reuniones con búsqueda para Windows y Mac. Según el fabricante, el registro es local; IA local solo con Ollama, LM Studio o Jan.',
    audience:
      'Personas que quieren un registro buscable de su pantalla y sus reuniones y necesitan saber qué se queda en local, qué llega a la nube y qué dejan abierto las fuentes.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Perfect Memory AI',
    targetKeywords: [
      'reseña perfect memory ai',
      'perfectmemory.ai',
      'grabación de pantalla local búsqueda',
      'transcripción de reuniones con ia windows mac',
      'alternativa a rewind windows',
      'ollama app memoria de pantalla',
      'mcp historial de pantalla claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AI es una app para Windows y Mac que, según su fabricante, registra tu pantalla y tus reuniones en tu propio equipo para poder buscarlas; su última versión, una beta para Mac, salió el 22 de diciembre de 2026.** La IA puede ejecutarse en la nube.',
    quickAnswerTop: {
      es: {
        question: '¿Es Perfect Memory AI una app de LLM local?',
        answer:
          'Solo si la configuras así. Según el fabricante, el registro, el reconocimiento de texto y el reconocimiento de voz se ejecutan en tu equipo, pero la IA integrada envía tu pregunta por el servidor del fabricante a un proveedor de IA; si el asistente apunta a un modelo de Ollama, LM Studio o Jan, la respuesta se queda en local.',
        bullets: [
          'El historial de pantalla se lee como texto y se busca por palabra clave o por significado.',
          'Se transcriben las reuniones de Zoom, Google Meet, Teams, Slack, Webex y WhatsApp.',
          'Un asistente responde preguntas sobre lo que viste, dijiste o escuchaste.',
          'Una conexión MCP opcional permite que Claude, ChatGPT u otros clientes MCP consulten tu historial.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Perfect Memory AI?', anchor: 'what-is-perfect-memory' },
      { label: 'Dónde conseguirla', anchor: 'get-it' },
      { label: 'Primeros pasos', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Local o nube: flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Disco, CPU e idiomas', anchor: 'resources' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no se pudo verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI es una app de código cerrado para Windows y Mac que graba tu pantalla y tus reuniones en tu equipo y deja que un asistente de IA responda preguntas sobre ellas.',
          },
          {
            type: 'plain-terms',
            text: 'Mantiene un diario buscable de lo que has visto en pantalla y dicho en reuniones; tú eliges si la IA que lee ese diario se ejecuta en tu equipo o en la nube.',
          },
        ],
        items: [
          'Mantenimiento: según el [feed de versiones](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) del fabricante, la beta 0.17.28 para Mac salió el 22 de diciembre de 2026 y la última versión estable para Mac, la 0.17.25, el 17 de octubre de 2026, por lo que no corresponde una advertencia de proyecto abandonado.',
          'Coste: según las [páginas de precios](https://www.perfectmemory.ai/pricing), un plan gratuito, Pro a $15 al mes facturado anualmente y un plan Pro Offline de pago único de $79 para quien aporta su propia IA.',
          'Plataformas: Windows 10 y 11, y macOS 14 o posterior en Apple Silicon.',
          'Fabricante: Perfect Memory LLC, sin código fuente publicado; sus [términos](https://www.perfectmemory.ai/terms) conceden una licencia «únicamente para tu uso personal y no comercial».',
          'Integraciones: una conexión MCP opcional con seis herramientas para Claude, ChatGPT y otros asistentes, desactivada por defecto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio web, los términos, la política de privacidad, las páginas de soporte, el blog, la ficha de Microsoft Store y el feed de versiones del fabricante, leídos el 22 de diciembre de 2026. PromptQuorum no ha instalado ni medido la app, así que la calidad de captura, la precisión de la búsqueda y los resultados con modelos locales no se evalúan.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: '¿Qué es Perfect Memory AI?',
        content: [
          '**Perfect Memory AI registra tu pantalla y tus reuniones en un PC con Windows o un Mac, lee el texto de la pantalla y te permite buscar y consultar ese historial.** El fabricante, Perfect Memory LLC, lo presenta como una forma de preguntar sobre «todo lo que has visto, dicho u oído». Se ofrece en un plan gratuito, un plan Pro anual y un plan Pro Offline de pago único.',
          'La app para Mac aparece marcada como nueva en la página de descarga. La app para Windows tiene su propia descarga y una ficha en Microsoft Store. El fabricante también publica en su [blog](https://www.perfectmemory.ai/blog) comparativas con Microsoft Recall, Screenpipe, Rewind, Granola y ChatGPT Computer History; son opiniones del propio fabricante y no se han evaluado aquí.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Perfect Memory AI se instala con doble clic en Windows y Mac; PromptQuorum no encontró versión para Linux ni web el 22 de diciembre de 2026.**',
        ],
        columns: ['Opción', 'Cómo conseguirla'],
        rows: [
          { 'Opción': 'Windows', 'Cómo conseguirla': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) o [instalador MSI](https://www.perfectmemory.ai/download/windows); Windows 10 y 11' },
          { 'Opción': 'macOS', 'Cómo conseguirla': '[Descarga DMG](https://www.perfectmemory.ai/download); macOS 14+, Apple Silicon (M1 o posterior)' },
          { 'Opción': 'Plan gratuito', 'Cómo conseguirla': '$0; 10 ayudas de IA y 30 reuniones de IA al mes' },
          { 'Opción': 'Pro', 'Cómo conseguirla': '$15 al mes, facturado anualmente' },
          { 'Opción': 'Pro Offline', 'Cómo conseguirla': '$79 de pago único; aporta tu propia IA' },
          { 'Opción': 'Estudiantes', 'Cómo conseguirla': '50 % de descuento: escribe al fabricante' },
          { 'Opción': 'Sitio web', 'Cómo conseguirla': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { 'Opción': 'Privacidad', 'Cómo conseguirla': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { 'Opción': 'Términos', 'Cómo conseguirla': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { 'Opción': 'Código fuente', 'Cómo conseguirla': 'No publicado' },
        ],
        note: 'Versiones leídas el 22 de diciembre de 2026: Mac estable 0.17.25 (publicada el 17 de octubre de 2026) y beta para Mac 0.17.28, una versión preliminar publicada el 22 de diciembre de 2026, en el [feed de versiones](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28) del fabricante. En Windows, la [ficha de Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) muestra una actualización del paquete el 9 de diciembre de 2026, una valoración de 3,9 sobre 10 valoraciones y el inglés como único idioma indicado; el enlace MSI ahora sirve una carpeta llamada 4.5.135 (era 4.0.187 el 30 de octubre de 2026), pero el sitio no dice si es la versión de la app. Los precios son las cifras en dólares estadounidenses del fabricante, leídas el 22 de diciembre de 2026, y no se han convertido; una entrada del blog del fabricante indica Pro a $15 al mes facturado anualmente o $19 facturado mensualmente; la página de precios solo indica los $15 con facturación anual. Las notas de versión y el blog también mencionan una app para iPhone, pero PromptQuorum no encontró ninguna ficha en App Store el 22 de diciembre de 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Primeros pasos',
        content: [
          '**Los pasos siguen la guía de instalación del fabricante; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Ejecuta el instalador de Windows o abre la imagen de disco de Mac y arrastra Perfect Memory a Aplicaciones.',
          },
          {
            title: 'Concede los permisos',
            whyItMatters: 'En Mac, permite primero la grabación de pantalla, porque sin ella no se captura nada, y después el micrófono para las transcripciones de reuniones.',
          },
          {
            title: 'Elige tu IA',
            whyItMatters: 'Usa el asistente integrado, o conecta Ollama, LM Studio o Jan si quieres que las respuestas se queden en tu equipo. La [entrada del blog del fabricante del 8 de diciembre de 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) recomienda un modelo de al menos 8.000 millones de parámetros y dice que el asistente necesita una cuenta con sesión iniciada incluso con un modelo local.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede del sitio web o del blog del fabricante, leídos el 22 de diciembre de 2026; ninguno se ha probado de forma independiente.**',
        ],
        items: [
          '**Búsqueda en el historial de pantalla.** El texto de tu pantalla se lee y se indexa, de modo que puedes buscar por palabra clave o por significado y filtrar por app, sitio web y fecha.',
          '**Transcripciones de reuniones.** La app reconoce reuniones de Zoom, Google Meet, Teams, Slack, Webex y WhatsApp, y en Mac también FaceTime, y transcribe lo que dices y oyes, sin que ningún bot se una a la llamada. Según la [entrada del 11 de diciembre de 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot), la transcripción usa Whisper en Windows y Parakeet en Mac, la transcripción te distingue de las demás personas sin nombrarlas, y el audio se borra una vez transcrito.',
          '**Asistente de IA.** Pregunta sobre lo que viste, dijiste u oíste; los planes de pago añaden actualizaciones para reuniones diarias, sugerencias de agenda para reuniones individuales, un resumen diario y resúmenes de investigación. La página de precios describe Pro como «unlimited everything with GPT-5.6».',
          '**Herramientas MCP.** Los asistentes conectados pueden llamar a seis herramientas, search_history, get_moment, get_timeline, search_meetings, get_meeting y get_transcript, para leer tu historial. La [página de MCP](https://www.perfectmemory.ai/mcp) nombra Claude Desktop, Claude Code, ChatGPT y Codex CLI, y dice que sirve cualquier cliente MCP.',
        ],
        note: 'El plan gratuito incluye búsqueda, grabaciones, transcripciones y llamadas MCP ilimitadas; los límites se aplican a las ayudas de IA y a las reuniones de IA. Según la entrada del blog del 8 de diciembre de 2026, un modelo local cuenta para esos límites igual que cualquier otro.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local o nube: flujo de datos y privacidad',
        content: [
          '**Según el fabricante, las capturas, el texto leído de ellas y las transcripciones de reuniones se generan y se guardan en tu propio equipo, y no sube las grabaciones.** La [política de privacidad](https://www.perfectmemory.ai/privacy), fechada el 30 de junio de 2026, indica que por defecto ninguna captura, vídeo ni audio sale del dispositivo. Las analíticas de uso y los informes de fallos se pueden desactivar; la política nombra a Vercel, AppCenter, Sentry, Fathom y Segment como socios de analítica y dice que los datos se almacenan en Estados Unidos.',
          '**Las respuestas de IA son la parte híbrida.** Si apuntas el asistente a un modelo de tu equipo mediante Ollama, LM Studio o Jan, el fabricante dice que las preguntas se responden allí. Con la IA integrada, tu pregunta y las partes de tu historial que necesita pasan por el servidor del fabricante hasta el proveedor de IA, que la política nombra como OpenAI (según la página Private by design del fabricante, sin los datos de tu cuenta); no se indica dónde se realiza ese procesamiento. Según el blog del fabricante, también se envía a su servidor un recuento de las solicitudes de IA, por tipo y proveedor pero sin contenido.',
          'La conexión con Claude y ChatGPT está desactivada hasta que la actives. Cuando un asistente la solicita, un relé en la nube pasa la petición a tu equipo y devuelve el resultado sin guardar ninguna de las dos cosas; el contenido llega entonces al proveedor de ese asistente bajo sus propios términos. Tú eliges si puede leer el historial de pantalla, las reuniones o ambos. Según el blog, la app para iPhone accede a tu historial por el mismo relé.',
          'Según el fabricante, en Mac cada captura se cifra con AES-256 y la clave se guarda en el Llavero; en Windows la base de datos, con el texto reconocido, se cifra automáticamente y las capturas pueden cifrarse en Ajustes. La app no cifra el índice de búsqueda, que depende de FileVault o BitLocker. La grabación se pausa en ventanas de navegación privada, se pueden excluir apps como un gestor de contraseñas y puedes borrar los últimos 15 minutos o todo.',
          'Los [términos](https://www.perfectmemory.ai/terms), vigentes desde el 30 de junio de 2026, nombran a Perfect Memory LLC con una dirección en Hillsboro, Oregón, se rigen por la ley de Colorado, exigen tener 18 años o más y prevén arbitraje vinculante. Sobre el consentimiento, la [página legal del fabricante](https://www.perfectmemory.ai/support/meetings/legal-compliance) dice que nadie en una llamada es avisado de la transcripción, sugiere decir «Uso una herramienta que toma notas por mí» y señala que no es asesoramiento jurídico. La página añade que alrededor de una docena de estados de EE. UU. exigen primero el acuerdo de todos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante, no resultados de una auditoría, y no hay código fuente publicado. PromptQuorum no ha inspeccionado el tráfico de red de la app. Grabar pantallas y reuniones puede captar información de otras personas, así que revisa las normas de consentimiento de tu situación; esto no es asesoramiento jurídico.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'Disco, CPU e idiomas',
        content: [
          '**Cada cifra de abajo es una afirmación del propio fabricante en sus páginas de soporte o su blog, leída el 22 de diciembre de 2026; PromptQuorum no ha medido ninguna.**',
        ],
        items: [
          '**Disco.** La [página de almacenamiento](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) sitúa el uso típico en unos 9 GB al mes y dice que una pantalla 4K necesita unas tres veces más.',
          '**CPU.** Según la [página de CPU](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), el reconocimiento de texto usa alrededor del 7 % de la CPU y la app usa como máximo un núcleo.',
          '**Batería.** Con batería, el procesamiento de los datos grabados se pausa; las capturas continúan y se cifran, pero no se pueden buscar hasta que se reanuda el procesamiento.',
          '**Frecuencia de capturas.** La [página de soporte](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) dice que se hace una captura cada 7 segundos de media, en un rango de 0,6 segundos a 1 hora; la entrada del blog del 8 de diciembre de 2026 dice cada 15 segundos y en cada cambio de app. PromptQuorum no pudo conciliar ambas cifras.',
          '**Historial conservado.** Según la entrada sobre notas de reuniones, las transcripciones se conservan 3 meses por defecto y puedes elegir más tiempo.',
          '**Idiomas.** Para el motor de Mac, Parakeet, la entrada lista 25 idiomas europeos, entre ellos inglés, alemán, francés, español, polaco y ucraniano; para Whisper en Windows dice «los idiomas más hablados» sin lista. La ficha de Microsoft Store muestra el inglés como único idioma.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quien pierde el hilo de lo que vio** y quiere un único cuadro de búsqueda para todo su historial de pantalla.',
          '**Quien vive en reuniones** y quiere transcripciones sin un bot en la llamada.',
          '**Usuarios de Ollama, LM Studio o Jan** que quieren que un modelo local responda preguntas sobre su propio historial.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no se pudo verificar',
        items: [
          '**Resultados con modelos locales.** PromptQuorum no ejecutó ningún modelo local con la app, así que se desconocen la calidad de las respuestas, la velocidad y el hardware necesario; el sitio no indica requisitos de sistema más allá del sistema operativo.',
          '**Seguridad y auditorías.** No hay código fuente ni auditoría independiente publicados. PromptQuorum no leyó ninguna indicación del país de constitución, y no se indica dónde se realiza el procesamiento de OpenAI.',
          '**Versión de Windows.** El enlace MSI servía el 22 de diciembre de 2026 una carpeta llamada 4.5.135, y el sitio no dice si es la versión de la app. La app para Mac lleva números de versión 0.x tempranos y compilaciones preliminares recientes.',
          '**Alcance de Pro Offline.** La página menciona actualizaciones y novedades de por vida, pero una segunda lista de funciones no tiene título, así que PromptQuorum no pudo saber si esos extras están incluidos.',
          '**Calidad de captura y coste.** La precisión del reconocimiento de texto, la calidad de las transcripciones y las cifras de disco, CPU y batería de arriba no se han probado.',
          '**Cobertura independiente.** PromptQuorum no encontró ninguna reseña independiente basada en pruebas prácticas el 22 de diciembre de 2026. Las búsquedas en inglés, coreano, japonés y alemán devolvieron fichas de directorios en ToolMage, INITE Atlas, EliteAI.tools y Product Hunt que repiten lo que afirma el fabricante; varios otros directorios rechazaron el acceso automatizado y no se leyeron.',
          '**App para iPhone.** Las notas de versión y el blog mencionan una app para iPhone, pero PromptQuorum no encontró ninguna ficha en App Store el 22 de diciembre de 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia principal'],
        rows: [
          { 'App': '[Screenpipe](/es/power-local-llm/screenpipe-review)', 'Plataformas': 'macOS, Windows, Linux', 'Precio / licencia': 'Gratis en un dispositivo / código disponible', 'Diferencia principal': 'Registra pantalla y audio en local; agentes de IA lo consultan por API REST y MCP' },
          { 'App': '[Dayflow](/es/power-local-llm/dayflow-review)', 'Plataformas': 'macOS', 'Precio / licencia': 'Plan gratuito, Pro $20 al mes / MIT', 'Diferencia principal': 'Convierte capturas en una cronología de la jornada; análisis con Ollama, LM Studio o tu propia clave de API' },
          { 'App': '[Anarlog](/es/power-local-llm/anarlog-review)', 'Plataformas': 'macOS, Windows, Linux', 'Precio / licencia': 'Plan gratuito / MIT', 'Diferencia principal': 'Bloc de notas de reuniones de código abierto, sin bot, que graba en tu dispositivo; IA local o en la nube' },
          { 'App': '[Meetily](/es/power-local-llm/meetily-review)', 'Plataformas': 'Windows, macOS', 'Precio / licencia': 'Edición Community gratuita / MIT', 'Diferencia principal': 'Tomador de notas de reuniones autoalojado; transcripción local, resúmenes mediante Ollama' },
        ],
        note: 'Las filas proceden de las reseñas de PromptQuorum enlazadas; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usarla sin enviar datos a OpenAI?',
            a: 'Sí, según el fabricante: dirige el asistente a un modelo que se ejecute en tu propio equipo. Para eso necesitas hardware capaz de ejecutar ese modelo, y PromptQuorum no ha probado el resultado.',
          },
          {
            q: '¿Qué incluye el plan Pro Offline de $79?',
            a: 'La página de precios lo describe como un pago único que requiere tu propia IA y menciona actualizaciones y novedades de por vida. Una segunda lista de funciones de esa página no tiene título, así que PromptQuorum no pudo saber si esos extras están incluidos.',
          },
          {
            q: '¿Puedo borrar lo que grabó?',
            a: 'El fabricante dice que se pueden borrar los últimos 15 minutos o todo con un par de clics, y excluir apps de la grabación. No se indica si el índice de búsqueda se vacía a la vez.',
          },
          {
            q: '¿Cuánto espacio en disco usa?',
            a: 'La página de almacenamiento del fabricante, leída el 22 de diciembre de 2026, indica unos 9 GB al mes en uso típico y unas tres veces más en una pantalla 4K. PromptQuorum no lo ha medido.',
          },
          {
            q: '¿Saben los demás en una reunión que se está transcribiendo?',
            a: 'Según la página legal del fabricante, nadie es avisado: la app no añade ningún invitado ni aviso de grabación. Sugiere avisar al empezar la llamada y señala que no es asesoramiento jurídico; las normas de consentimiento varían según el lugar.',
          },
          {
            q: '¿Qué idiomas cubre la transcripción de reuniones?',
            a: 'Según la entrada del blog del fabricante del 11 de diciembre de 2026, el motor de Mac cubre 25 idiomas europeos, entre ellos inglés, alemán, francés, español, polaco y ucraniano, y Whisper en Windows cubre «los idiomas más hablados» sin lista. La ficha de Microsoft Store muestra solo el inglés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Perfect Memory AI es una forma activamente actualizada de tener un registro con búsqueda de tu pantalla y tus reuniones en Windows y Mac, con un plan gratuito para probar y una vía documentada hacia la IA local con Ollama, LM Studio o Jan. En contra, la ruta de IA por defecto pasa, según la política de privacidad, por el servidor del fabricante y llega a OpenAI, el código es cerrado, los términos conceden una licencia personal y no comercial, no se indica ninguna versión de la app para Windows, PromptQuorum no encontró ninguna reseña independiente basada en pruebas prácticas, y ninguna afirmación sobre privacidad, precisión o recursos se pudo comprobar aquí. Encaja con quienes estén dispuestos a conectar su propio modelo local y probar antes el plan gratuito; quien maneje material confidencial debería leer la política de privacidad y las notas de cifrado antes de grabar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Perfect Memory AI](https://www.perfectmemory.ai), su [página de MCP](https://www.perfectmemory.ai/mcp) y su [blog](https://www.perfectmemory.ai/blog) — funciones y comparativas, leídos el 22 de diciembre de 2026.',
          '[Precios](https://www.perfectmemory.ai/pricing) y [precios de Pro Offline](https://www.perfectmemory.ai/pricing/pro-offline) — planes y pago único, leídos el 22 de diciembre de 2026.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — IA local, cifrado y controles de grabación, leído el 22 de diciembre de 2026.',
          '[Política de privacidad](https://www.perfectmemory.ai/privacy) (fechada el 30 de junio de 2026) y [términos](https://www.perfectmemory.ai/terms) (vigentes desde el 30 de junio de 2026) — recogida de datos, terceros, licencia y ley aplicable, leídos el 22 de diciembre de 2026.',
          'Páginas de soporte sobre [almacenamiento](https://www.perfectmemory.ai/support/storage-resources/storage-requirements), [uso de CPU](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), [frecuencia de capturas](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) y [cumplimiento legal](https://www.perfectmemory.ai/support/meetings/legal-compliance) — cifras de recursos y notas sobre consentimiento, leídas el 22 de diciembre de 2026.',
          'Entradas del blog del fabricante del [8 de diciembre de 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) (modelos locales) y del [11 de diciembre de 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) (notas de reuniones) — leídas el 22 de diciembre de 2026.',
          '[Página de descarga](https://www.perfectmemory.ai/download) y [guía de instalación](https://www.perfectmemory.ai/support/getting-started/how-to-install) — plataformas y requisitos, leídas el 22 de diciembre de 2026.',
          '[Feed de versiones para Mac](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — versiones 0.17.25 y 0.17.28 y sus fechas, leído el 22 de diciembre de 2026; [ficha de Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) — actualización del paquete, valoración e idioma, leída el 22 de diciembre de 2026.',
          'Fichas de directorios de terceros, sin pruebas prácticas: [ToolMage](https://www.toolmage.com/es/tool/perfect-memory-ai/), [INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) y [EliteAI.tools](https://eliteai.tools/tool/perfect-memory), leídas el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Screenpipe](/es/power-local-llm/screenpipe-review) — una app de memoria de pantalla y audio con servidor MCP para agentes de IA.',
          '[Reseña de Anarlog](/es/power-local-llm/anarlog-review) — un bloc de notas de reuniones de código abierto con IA local o en la nube a elegir.',
          '[Reseña de Meetily](/es/power-local-llm/meetily-review) — un tomador de notas de reuniones autoalojado con resúmenes locales.',
          '[Herramientas de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — la comparación de categoría para herramientas de transcripción.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
          '[Reseña de Dayflow](/es/power-local-llm/dayflow-review) — una app para Mac con plan gratuito que convierte capturas en una cronología de la jornada, con análisis en Ollama, LM Studio o tu propia clave de API.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-fr.webp',
    title: 'Avis sur Perfect Memory AI : mémoire d\'écran et de réunions consultable',
    seoTitle: 'Avis sur Perfect Memory AI : recherche écran et réunions',
    intro:
      'Perfect Memory AI est une application Windows et Mac de [Perfect Memory LLC](https://www.perfectmemory.ai) qui, selon son éditeur, enregistre ce qui s\'affiche à l\'écran et transcrit vos réunions sur votre propre machine, pour que vous puissiez ensuite y chercher et l\'interroger. Ses réponses d\'IA ne sont locales que si vous connectez Ollama, LM Studio ou Jan ; sinon elles passent par le serveur de l\'éditeur. Cet avis s\'appuie sur le site de l\'éditeur, ses conditions d\'utilisation, sa politique de confidentialité, ses pages d\'assistance, son blog, sa fiche Microsoft Store et son flux de versions, lus le 22 décembre 2026 ; PromptQuorum n\'a pas testé l\'application en pratique.',
    metaDescription:
      'Avis sur Perfect Memory AI : selon l\'éditeur, appli Windows/Mac qui enregistre écran et réunions. IA locale seulement avec Ollama, LM Studio ou Jan.',
    twitterDescription:
      'Avis sur Perfect Memory AI : mémoire d\'écran et de réunions consultable pour Windows et Mac. Selon l\'éditeur, enregistrement local ; IA locale seulement avec Ollama, LM Studio ou Jan.',
    audience:
      'Les personnes qui veulent un historique consultable de leur écran et de leurs réunions et doivent savoir ce qui tourne en local, ce qui part dans le cloud et ce que les sources laissent non confirmé.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Perfect Memory AI',
    targetKeywords: [
      'avis perfect memory ai',
      'perfectmemory.ai',
      'enregistrement d\'écran local recherche',
      'transcription de réunions ia windows mac',
      'alternative à rewind windows',
      'ollama application mémoire d\'écran',
      'mcp historique d\'écran claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AI est une application Windows et Mac qui, selon son éditeur, enregistre votre écran et vos réunions sur votre ordinateur pour les rendre consultables ; sa dernière version, une bêta Mac, est sortie le 22 décembre 2026.** L\'IA peut tourner dans le cloud.',
    quickAnswerTop: {
      fr: {
        question: 'Perfect Memory AI est-elle une application de LLM local ?',
        answer:
          'Seulement si vous la configurez ainsi. Selon l\'éditeur, l\'enregistrement, la reconnaissance de texte et la reconnaissance vocale tournent sur votre ordinateur, mais l\'IA intégrée envoie votre question via le serveur de l\'éditeur à un fournisseur d\'IA ; si l\'assistant pointe vers un modèle d\'Ollama, de LM Studio ou de Jan, la réponse reste locale.',
        bullets: [
          'L\'historique d\'écran est lu comme du texte et se recherche par mot-clé ou par sens.',
          'Les réunions Zoom, Google Meet, Teams, Slack, Webex et WhatsApp sont transcrites.',
          'Un assistant répond aux questions sur ce que vous avez vu, dit ou entendu.',
          'Une connexion MCP facultative permet à Claude, ChatGPT ou d\'autres clients MCP d\'interroger votre historique.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que Perfect Memory AI ?', anchor: 'what-is-perfect-memory' },
      { label: 'Où l\'obtenir', anchor: 'get-it' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Local ou cloud : flux de données et confidentialité', anchor: 'privacy' },
      { label: 'Disque, processeur et langues', anchor: 'resources' },
      { label: 'À qui s\'adresse-t-elle ?', anchor: 'who-should-use' },
      { label: 'Ce qui n\'a pas pu être vérifié', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI est une application Windows et Mac à code fermé qui enregistre votre écran et vos réunions sur votre ordinateur et laisse un assistant IA répondre à vos questions à ce sujet.',
          },
          {
            type: 'plain-terms',
            text: 'Elle tient un journal consultable de ce que vous avez vu à l\'écran et dit en réunion ; vous choisissez si l\'IA qui lit ce journal tourne sur votre machine ou dans le cloud.',
          },
        ],
        items: [
          'Maintenance : selon le [flux de versions](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) de l\'éditeur, la bêta Mac 0.17.28 est sortie le 22 décembre 2026 et la dernière version stable pour Mac, 0.17.25, le 17 octobre 2026 ; aucun avertissement de projet inactif ne s\'applique donc.',
          'Coût : selon les [pages de tarifs](https://www.perfectmemory.ai/pricing), une offre gratuite, Pro à $15 par mois facturé à l\'année, et une offre Pro Offline à $79 en paiement unique pour ceux qui apportent leur propre IA.',
          'Plateformes : Windows 10 et 11, et macOS 14 ou plus récent sur Apple Silicon.',
          'Éditeur : Perfect Memory LLC, sans code source publié ; ses [conditions d\'utilisation](https://www.perfectmemory.ai/terms) accordent une licence « uniquement pour votre usage personnel et non commercial ».',
          'Intégrations : une connexion MCP facultative à six outils pour Claude, ChatGPT et d\'autres assistants, désactivée par défaut.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s\'appuie sur le site de l\'éditeur, ses conditions d\'utilisation, sa politique de confidentialité, ses pages d\'assistance, son blog, sa fiche Microsoft Store et son flux de versions, lus le 22 décembre 2026. PromptQuorum n\'a ni installé ni mesuré l\'application ; la qualité de capture, la précision de la recherche et les résultats avec des modèles locaux ne sont donc pas évalués.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'Qu\'est-ce que Perfect Memory AI ?',
        content: [
          '**Perfect Memory AI enregistre votre écran et vos réunions sur un PC Windows ou un Mac, lit le texte affiché et vous laisse rechercher et interroger cet historique.** L\'éditeur, Perfect Memory LLC, la présente comme un moyen de poser des questions sur « tout ce que vous avez vu, dit ou entendu ». Elle existe en offre gratuite, en offre Pro facturée à l\'année et en offre Pro Offline à paiement unique.',
          'L\'application Mac est signalée comme nouvelle sur la page de téléchargement. L\'application Windows a son propre téléchargement et une fiche Microsoft Store. L\'éditeur publie aussi sur son [blog](https://www.perfectmemory.ai/blog) des comparatifs avec Microsoft Recall, Screenpipe, Rewind, Granola et ChatGPT Computer History ; ce sont ses propres points de vue, non évalués ici.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l\'obtenir',
        content: [
          '**Perfect Memory AI s\'installe d\'un double-clic sous Windows et Mac ; PromptQuorum n\'a trouvé aucune version Linux ni web listée le 22 décembre 2026.**',
        ],
        columns: ['Option', 'Comment l\'obtenir'],
        rows: [
          { 'Option': 'Windows', 'Comment l\'obtenir': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) ou [installeur MSI](https://www.perfectmemory.ai/download/windows) ; Windows 10 et 11' },
          { 'Option': 'macOS', 'Comment l\'obtenir': '[Téléchargement DMG](https://www.perfectmemory.ai/download) ; macOS 14+, Apple Silicon (M1 ou plus récent)' },
          { 'Option': 'Offre gratuite', 'Comment l\'obtenir': '$0 ; 10 aides IA et 30 réunions IA par mois' },
          { 'Option': 'Pro', 'Comment l\'obtenir': '$15 par mois, facturé à l\'année' },
          { 'Option': 'Pro Offline', 'Comment l\'obtenir': '$79 en une fois ; apportez votre IA' },
          { 'Option': 'Étudiants', 'Comment l\'obtenir': '50 % de remise : écrire à l\'éditeur' },
          { 'Option': 'Site web', 'Comment l\'obtenir': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { 'Option': 'Confidentialité', 'Comment l\'obtenir': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { 'Option': 'Conditions d\'utilisation', 'Comment l\'obtenir': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { 'Option': 'Code source', 'Comment l\'obtenir': 'Non publié' },
        ],
        note: 'Versions lues le 22 décembre 2026 : Mac stable 0.17.25 (publiée le 17 octobre 2026) et bêta Mac 0.17.28, une préversion publiée le 22 décembre 2026, dans le [flux de versions](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28) de l\'éditeur. Pour Windows, la [fiche Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) indique une mise à jour du paquet le 9 décembre 2026, une note de 3,9 sur 10 évaluations et l\'anglais comme seule langue listée ; le lien MSI renvoie désormais un dossier nommé 4.5.135 (4.0.187 le 30 octobre 2026), mais le site ne précise pas s\'il s\'agit de la version de l\'application. Les prix sont les montants en dollars américains de l\'éditeur, lus le 22 décembre 2026, et ne sont pas convertis ; un article de blog de l\'éditeur indique Pro à $15 par mois facturé à l\'année ou $19 facturé au mois ; la page des tarifs ne mentionne que les $15 en facturation annuelle. Les notes de version et le blog mentionnent aussi une application iPhone, mais PromptQuorum n\'a trouvé aucune fiche App Store le 22 décembre 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Les étapes suivent le guide d\'installation de l\'éditeur ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Installer l\'application',
            whyItMatters: 'Lancez l\'installeur Windows ou ouvrez l\'image disque Mac et faites glisser Perfect Memory dans Applications.',
          },
          {
            title: 'Accorder les autorisations',
            whyItMatters: 'Sur Mac, autorisez d\'abord l\'enregistrement de l\'écran, car sans lui rien n\'est capturé, puis le micro pour les transcriptions de réunions.',
          },
          {
            title: 'Choisir son IA',
            whyItMatters: 'Utilisez l\'assistant intégré, ou connectez Ollama, LM Studio ou Jan si vous voulez que les réponses restent sur votre ordinateur. L\'[article de blog de l\'éditeur du 8 décembre 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) recommande un modèle d\'au moins 8 milliards de paramètres et indique que l\'assistant exige un compte connecté, même avec un modèle local.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou du blog de l\'éditeur, lus le 22 décembre 2026 ; aucun n\'a été testé de façon indépendante.**',
        ],
        items: [
          '**Recherche dans l\'historique d\'écran.** Le texte affiché est lu et indexé, ce qui permet de chercher par mot-clé ou par sens et de filtrer par application, site web et date.',
          '**Transcriptions de réunions.** L\'application reconnaît les réunions sur Zoom, Google Meet, Teams, Slack, Webex et WhatsApp, ainsi que FaceTime sur Mac, et transcrit ce que vous dites et entendez, sans bot qui rejoigne l\'appel. Selon l\'[article de blog du 11 décembre 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot), la transcription utilise Whisper sous Windows et Parakeet sur Mac, la transcription vous distingue des autres personnes sans les nommer, et l\'audio est supprimé une fois transcrit.',
          '**Assistant d\'IA.** Posez des questions sur ce que vous avez vu, dit ou entendu ; les offres payantes ajoutent des points de suivi quotidiens, des suggestions d\'ordre du jour pour les entretiens individuels, un résumé du jour et des synthèses de recherche. La page des tarifs décrit Pro comme « unlimited everything with GPT-5.6 ».',
          '**Outils MCP.** Les assistants connectés peuvent appeler six outils, search_history, get_moment, get_timeline, search_meetings, get_meeting et get_transcript, pour lire votre historique. La [page MCP](https://www.perfectmemory.ai/mcp) cite Claude Desktop, Claude Code, ChatGPT et Codex CLI, et dit que tout client MCP fonctionne.',
        ],
        note: 'L\'offre gratuite inclut recherche, enregistrements, transcriptions et appels MCP illimités ; les limites portent sur les aides IA et les réunions IA. Selon l\'article de blog du 8 décembre 2026, un modèle local compte dans ces limites comme n\'importe quel autre.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local ou cloud : flux de données et confidentialité',
        content: [
          '**Selon l\'éditeur, les captures d\'écran, le texte qui en est lu et les transcriptions de réunions sont produits et stockés sur votre propre ordinateur, et il ne téléverse pas les enregistrements.** La [politique de confidentialité](https://www.perfectmemory.ai/privacy), datée du 30 juin 2026, indique que, par défaut, aucune capture, vidéo ni donnée audio ne quitte l\'appareil. Les statistiques d\'usage et les rapports de plantage peuvent être désactivés ; la politique cite Vercel, AppCenter, Sentry, Fathom et Segment comme partenaires d\'analyse et dit que les données sont stockées aux États-Unis.',
          '**Les réponses d\'IA sont la partie hybride.** Si vous dirigez l\'assistant vers un modèle de votre ordinateur via Ollama, LM Studio ou Jan, l\'éditeur dit que les questions y sont traitées. Avec l\'IA intégrée, votre question et les parties de votre historique nécessaires transitent par le serveur de l\'éditeur jusqu\'au fournisseur d\'IA, que la politique nomme OpenAI (selon la page Private by design de l\'éditeur, sans vos données de compte) ; le lieu de ce traitement n\'est pas indiqué. Selon le blog de l\'éditeur, un décompte des requêtes d\'IA, par type et fournisseur mais sans contenu, est aussi envoyé à son serveur.',
          'La connexion à Claude et à ChatGPT est désactivée tant que vous ne l\'activez pas. Quand un assistant la sollicite, un relais cloud transmet la requête à votre ordinateur et le résultat en retour, sans conserver ni l\'une ni l\'autre ; le contenu parvient ensuite au fournisseur de cet assistant selon ses propres conditions. Vous choisissez s\'il peut lire l\'historique d\'écran, les réunions ou les deux. Selon le blog, l\'application iPhone accède à votre historique par le même relais.',
          'Selon l\'éditeur, sur Mac, chaque capture est chiffrée en AES-256 et la clé reste dans le Trousseau ; sous Windows, la base de données, texte reconnu compris, est chiffrée automatiquement et les captures peuvent l\'être dans les réglages. L\'index de recherche n\'est pas chiffré par l\'application et s\'appuie sur FileVault ou BitLocker. L\'enregistrement se met en pause dans les fenêtres de navigation privée, des applications comme un gestionnaire de mots de passe peuvent être exclues, et vous pouvez supprimer les 15 dernières minutes ou tout.',
          'Les [conditions d\'utilisation](https://www.perfectmemory.ai/terms), en vigueur le 30 juin 2026, nomment Perfect Memory LLC avec une adresse à Hillsboro, dans l\'Oregon, sont régies par le droit du Colorado, exigent d\'avoir 18 ans ou plus et prévoient un arbitrage contraignant. Sur le consentement, la [page juridique de l\'éditeur](https://www.perfectmemory.ai/support/meetings/legal-compliance) dit que personne dans un appel n\'est prévenu de la transcription, suggère de dire « J\'utilise un outil qui prend des notes pour moi » et précise qu\'elle ne constitue pas un conseil juridique. La page ajoute qu\'environ une douzaine d\'États américains exigent d\'abord l\'accord de tous.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l\'éditeur, non des résultats d\'audit, et aucun code source n\'est publié. PromptQuorum n\'a pas inspecté le trafic réseau de l\'application. Enregistrer des écrans et des réunions peut capter des informations sur d\'autres personnes ; vérifiez les règles de consentement applicables à votre situation. Ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'Disque, processeur et langues',
        content: [
          '**Chaque chiffre ci-dessous est une déclaration de l\'éditeur sur ses pages d\'assistance ou son blog, lue le 22 décembre 2026 ; PromptQuorum n\'en a mesuré aucun.**',
        ],
        items: [
          '**Disque.** La [page sur le stockage](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) situe l\'usage typique à environ 9 Go par mois et dit qu\'un écran 4K en demande environ trois fois plus.',
          '**Processeur.** Selon la [page sur le processeur](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), la reconnaissance de texte occupe environ 7 % du processeur et l\'application utilise au plus un cœur.',
          '**Batterie.** Sur batterie, le traitement des données enregistrées se met en pause ; les captures continuent et sont chiffrées, mais elles ne sont consultables qu\'une fois le traitement repris.',
          '**Fréquence des captures.** La [page d\'assistance](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) indique une capture toutes les 7 secondes en moyenne, dans une plage de 0,6 seconde à 1 heure ; l\'article de blog du 8 décembre 2026 indique toutes les 15 secondes et à chaque changement d\'application. PromptQuorum n\'a pas pu concilier les deux.',
          '**Durée de conservation.** Selon l\'article sur les notes de réunion, les transcriptions sont conservées 3 mois par défaut, et vous pouvez choisir plus long.',
          '**Langues.** Pour le moteur Mac Parakeet, l\'article liste 25 langues européennes, dont l\'anglais, l\'allemand, le français, l\'espagnol, le polonais et l\'ukrainien ; pour Whisper sous Windows, il parle des « langues les plus parlées » sans liste. La fiche Microsoft Store indique l\'anglais comme seule langue.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse-t-elle ?',
        items: [
          '**Les personnes qui perdent le fil de ce qu\'elles ont vu** et veulent un seul champ de recherche pour tout leur historique d\'écran.',
          '**Les professionnels enchaînant les réunions** qui veulent des transcriptions sans robot dans l\'appel.',
          '**Les utilisateurs d\'Ollama, LM Studio ou Jan** qui veulent qu\'un modèle local réponde aux questions sur leur propre historique.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce qui n\'a pas pu être vérifié',
        items: [
          '**Résultats avec des modèles locaux.** PromptQuorum n\'a pas fait fonctionner de modèle local avec l\'application ; la qualité des réponses, la vitesse et le matériel requis sont inconnus, et le site n\'indique aucune configuration minimale hormis le système d\'exploitation.',
          '**Sécurité et audits.** Ni code source ni audit indépendant ne sont publiés. PromptQuorum n\'a lu aucune mention du pays d\'immatriculation, et le lieu du traitement par OpenAI n\'est pas indiqué.',
          '**Version Windows.** Le lien MSI renvoyait le 22 décembre 2026 un dossier nommé 4.5.135 ; le site ne précise pas s\'il s\'agit de la version de l\'application. L\'application Mac porte des numéros de version 0.x précoces et des préversions récentes.',
          '**Contenu de Pro Offline.** La page mentionne des mises à jour et des nouveautés à vie, mais une seconde liste de fonctions n\'a pas de titre ; PromptQuorum n\'a donc pas pu savoir si ces extras sont inclus.',
          '**Qualité de capture et coût.** La précision de la reconnaissance de texte, la qualité des transcriptions de réunions et les chiffres de disque, de processeur et de batterie ci-dessus n\'ont pas été testés.',
          '**Couverture indépendante.** PromptQuorum n\'a trouvé aucun avis indépendant fondé sur un essai pratique le 22 décembre 2026. Des recherches en anglais, coréen, japonais et allemand ont renvoyé des fiches d\'annuaires sur ToolMage, INITE Atlas, EliteAI.tools et Product Hunt qui répètent les affirmations de l\'éditeur ; plusieurs autres annuaires ont refusé l\'accès automatisé et n\'ont pas été lus.',
          '**Application iPhone.** Les notes de version et le blog mentionnent une application iPhone, mais PromptQuorum n\'a trouvé aucune fiche App Store le 22 décembre 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          { 'Application': '[Screenpipe](/fr/power-local-llm/screenpipe-review)', 'Plateformes': 'macOS, Windows, Linux', 'Prix / licence': 'Gratuit sur un appareil / source disponible', 'Différence principale': 'Enregistre écran et audio en local ; des agents d\'IA y cherchent via une API REST et MCP' },
          { 'Application': '[Dayflow](/fr/power-local-llm/dayflow-review)', 'Plateformes': 'macOS', 'Prix / licence': 'Offre gratuite, Pro $20 par mois / MIT', 'Différence principale': 'Transforme des captures en chronologie de journée de travail ; analyse avec Ollama, LM Studio ou votre propre clé d\'API' },
          { 'Application': '[Anarlog](/fr/power-local-llm/anarlog-review)', 'Plateformes': 'macOS, Windows, Linux', 'Prix / licence': 'Offre gratuite / MIT', 'Différence principale': 'Bloc-notes de réunion open source, sans robot, qui enregistre sur votre appareil ; IA locale ou cloud' },
          { 'Application': '[Meetily](/fr/power-local-llm/meetily-review)', 'Plateformes': 'Windows, macOS', 'Prix / licence': 'Édition communautaire gratuite / MIT', 'Différence principale': 'Preneur de notes de réunion auto-hébergé ; transcription locale, résumés via Ollama' },
        ],
        note: 'Les lignes viennent des avis PromptQuorum liés ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je l\'utiliser sans envoyer de données à OpenAI ?',
            a: 'Oui, selon l\'éditeur : orientez l\'assistant vers un modèle qui tourne sur votre propre ordinateur. Il faut alors un matériel capable d\'exécuter ce modèle, et PromptQuorum n\'a pas testé le résultat.',
          },
          {
            q: 'Que permet d\'obtenir Pro Offline à $79 ?',
            a: 'La page des tarifs le décrit comme un paiement unique qui exige votre propre IA et mentionne des mises à jour et des nouveautés à vie. Une seconde liste de fonctions sur cette page n\'a pas de titre ; PromptQuorum n\'a donc pas pu savoir si ces extras sont inclus.',
          },
          {
            q: 'Puis-je supprimer ce qui a été enregistré ?',
            a: 'L\'éditeur indique que l\'on peut supprimer les 15 dernières minutes ou tout en quelques clics, et exclure des applications de l\'enregistrement. Il n\'est pas précisé si l\'index de recherche est vidé en même temps.',
          },
          {
            q: 'Quel espace disque faut-il ?',
            a: 'La page de stockage de l\'éditeur, lue le 22 décembre 2026, indique environ 9 Go par mois en usage typique et environ trois fois plus sur un écran 4K. PromptQuorum ne l\'a pas mesuré.',
          },
          {
            q: 'Les autres participants savent-ils qu\'on transcrit ?',
            a: 'Selon la page juridique de l\'éditeur, personne n\'est prévenu : l\'application n\'ajoute ni invité ni bandeau d\'enregistrement. Elle suggère de prévenir en début d\'appel et précise qu\'elle ne constitue pas un conseil juridique ; les règles de consentement varient selon le lieu.',
          },
          {
            q: 'Quelles langues la transcription des réunions couvre-t-elle ?',
            a: 'Selon l\'article de blog de l\'éditeur du 11 décembre 2026, le moteur Mac couvre 25 langues européennes, dont l\'anglais, l\'allemand, le français, l\'espagnol, le polonais et l\'ukrainien, et Whisper sous Windows les « langues les plus parlées » sans liste. La fiche Microsoft Store n\'indique que l\'anglais.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Perfect Memory AI est un moyen activement mis à jour d\'obtenir un historique consultable de votre écran et de vos réunions sous Windows et Mac, avec une offre gratuite pour essayer et une voie documentée vers l\'IA locale via Ollama, LM Studio ou Jan. En face, la voie d\'IA par défaut passe, selon la politique de confidentialité, par le serveur de l\'éditeur puis OpenAI, le code est fermé, les conditions accordent une licence personnelle et non commerciale, aucune version de l\'application Windows n\'est indiquée, PromptQuorum n\'a trouvé aucun avis indépendant fondé sur un essai pratique, et aucune affirmation sur la confidentialité, la précision ou les ressources n\'a pu être vérifiée ici. Elle convient à ceux qui sont prêts à connecter leur propre modèle local et à tester d\'abord l\'offre gratuite ; qui manipule des documents confidentiels devrait lire la politique de confidentialité et les notes de chiffrement avant d\'enregistrer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Perfect Memory AI](https://www.perfectmemory.ai), sa [page MCP](https://www.perfectmemory.ai/mcp) et son [blog](https://www.perfectmemory.ai/blog) — fonctions et comparatifs, lus le 22 décembre 2026.',
          '[Tarifs](https://www.perfectmemory.ai/pricing) et [tarifs Pro Offline](https://www.perfectmemory.ai/pricing/pro-offline) — offres et paiement unique, lus le 22 décembre 2026.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — IA locale, chiffrement et contrôles d\'enregistrement, lus le 22 décembre 2026.',
          '[Politique de confidentialité](https://www.perfectmemory.ai/privacy) (datée du 30 juin 2026) et [conditions d\'utilisation](https://www.perfectmemory.ai/terms) (en vigueur le 30 juin 2026) — collecte de données, tiers, licence et droit applicable, lus le 22 décembre 2026.',
          'Pages d\'assistance sur le [stockage](https://www.perfectmemory.ai/support/storage-resources/storage-requirements), l\'[usage du processeur](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), la [fréquence des captures](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) et la [conformité juridique](https://www.perfectmemory.ai/support/meetings/legal-compliance) — chiffres de ressources et notes sur le consentement, lues le 22 décembre 2026.',
          'Articles de blog de l\'éditeur du [8 décembre 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) (modèles locaux) et du [11 décembre 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) (notes de réunion) — lus le 22 décembre 2026.',
          '[Page de téléchargement](https://www.perfectmemory.ai/download) et [guide d\'installation](https://www.perfectmemory.ai/support/getting-started/how-to-install) — plateformes et prérequis, lus le 22 décembre 2026.',
          '[Flux de versions Mac](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — versions 0.17.25 et 0.17.28 et leurs dates, lu le 22 décembre 2026 ; [fiche Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) — mise à jour du paquet, note et langue, lue le 22 décembre 2026.',
          'Fiches d\'annuaires tiers, sans essai pratique : [ToolMage](https://www.toolmage.com/fr/tool/perfect-memory-ai/), [INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) et [EliteAI.tools](https://eliteai.tools/tool/perfect-memory), lues le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Screenpipe](/fr/power-local-llm/screenpipe-review) — une application de mémoire d\'écran et d\'audio avec serveur MCP pour agents d\'IA.',
          '[Avis sur Anarlog](/fr/power-local-llm/anarlog-review) — un bloc-notes de réunion open source avec choix entre IA locale et cloud.',
          '[Avis sur Meetily](/fr/power-local-llm/meetily-review) — un outil de notes de réunion auto-hébergé avec résumés locaux.',
          '[Outils vocaux et audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — la comparaison de catégorie pour les outils de transcription.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale.',
          '[Avis sur Dayflow](/fr/power-local-llm/dayflow-review) — une application Mac avec offre gratuite qui transforme des captures en chronologie de journée de travail, avec analyse via Ollama, LM Studio ou votre propre clé d\'API.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-ja.webp',
    title: 'Perfect Memory AI レビュー：画面と会議を検索できる記憶アプリ',
    seoTitle: 'Perfect Memory AI レビュー：画面と会議を検索',
    intro:
      'Perfect Memory AIは、[Perfect Memory LLC](https://www.perfectmemory.ai)が提供するWindows・Mac向けアプリで、開発元によると、画面に表示された内容を記録し、会議を自分のパソコン上で文字起こしして、あとから検索や質問ができます。AIの回答がローカルで完結するのはOllama、LM Studio、Janを接続した場合だけで、それ以外は開発元のサーバーを経由します。このレビューは、開発元のウェブサイト、利用規約、プライバシーポリシー、サポートページ、ブログ、Microsoft Storeの掲載ページ、リリースフィードを2026年12月22日に読み取った内容に基づいています。PromptQuorumはこのアプリを実際には試していません。',
    metaDescription:
      'Perfect Memory AIのレビュー。開発元によるとWindows・Macで画面と会議をローカル記録するアプリ。AIがローカルになるのはOllama、LM Studio、Janを使う場合のみ。',
    twitterDescription:
      'Perfect Memory AIのレビュー。WindowsとMacで画面と会議を検索できる記憶アプリ。開発元によると記録はローカルで、AIがローカルになるのはOllama、LM Studio、Janのみ。',
    audience:
      '画面や会議を検索できる形で残したい方で、どこがローカルで動き、どこがクラウドに送られ、情報源が何を確認していないのかを知りたい方向けの記事です。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Perfect Memory AI レビュー',
    targetKeywords: [
      'perfect memory ai レビュー',
      'perfectmemory.ai',
      '画面録画 ローカル 検索',
      'AI 会議 文字起こし windows mac',
      'rewind 代替 windows',
      'ollama 画面 記憶 アプリ',
      'mcp 画面履歴 claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AIは、開発元によると、画面と会議を自分のパソコン上で記録して検索できるようにするWindows・Mac向けアプリで、最新のビルドであるMac版ベータは2026年12月22日に公開されました。** AIの回答はクラウドで動くことがあります。',
    quickAnswerTop: {
      ja: {
        question: 'Perfect Memory AIはローカルLLMアプリですか？',
        answer:
          '設定次第です。開発元によると、録画、文字認識、音声認識はパソコン上で動きますが、内蔵AIは質問を開発元のサーバー経由でAIプロバイダーに送ります。アシスタントをOllama、LM Studio、Janのモデルに向ければ、回答はローカルに留まります。',
        bullets: [
          '画面履歴はテキストとして読み取られ、キーワードや意味で検索できます。',
          'Zoom、Google Meet、Teams、Slack、Webex、WhatsAppの会議を文字起こしします。',
          '見たこと、話したこと、聞いたことについてアシスタントが質問に答えます。',
          '任意のMCP接続で、Claude、ChatGPTなどのMCPクライアントから履歴を検索できます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Perfect Memory AIとは', anchor: 'what-is-perfect-memory' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '使い始める手順', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'ローカルかクラウドか：データの流れとプライバシー', anchor: 'privacy' },
      { label: 'ディスク・CPU・対応言語の数値', anchor: 'resources' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AIは、画面と会議をPC上で記録し、AIアシスタントがそれについての質問に答える、クローズドソースのWindows／Mac向けアプリです。',
          },
          {
            type: 'plain-terms',
            text: '画面で見たことや会議で話したことを検索できる日記のように残します。その日記を読むAIを自分のマシンで動かすか、クラウドで動かすかは利用者が選べます。',
          },
        ],
        items: [
          '更新状況：開発元の[リリースフィード](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases)によると、Mac版ベータ0.17.28は2026年12月22日、Mac版の最新の安定版0.17.25は2026年10月17日に公開されました。停止プロジェクトの警告は該当しません。',
          '費用：[料金ページ](https://www.perfectmemory.ai/pricing)によると、無料プラン、年払いで月額$15のPro、自分のAIを使う人向けの買い切り$79のPro Offlineがあります。',
          '対応プラットフォーム：Windows 10／11、およびApple SiliconのmacOS 14以降です。',
          '開発元：Perfect Memory LLC。ソースコードは非公開で、[利用規約](https://www.perfectmemory.ai/terms)は「個人的かつ非商用の利用に限る」ライセンスを付与しています。',
          '連携：Claude、ChatGPTなどのアシスタント向けに、6つのツールを持つ任意のMCP接続があり、初期設定ではオフです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、開発元のウェブサイト、利用規約、プライバシーポリシー、サポートページ、ブログ、Microsoft Storeの掲載ページ、リリースフィードを2026年12月22日に読み取った内容に基づいています。PromptQuorumはアプリをインストールも計測もしていないため、記録の品質、検索の精度、ローカルモデルでの結果は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'Perfect Memory AIとは',
        content: [
          '**Perfect Memory AIは、WindowsのPCまたはMac上で画面と会議を記録し、表示されたテキストを読み取って、その履歴を検索・質問できるようにします。** 提供元のPerfect Memory LLCは、「見たこと、話したこと、聞いたことのすべて」について質問できるものと説明しています。無料プラン、年払いのProプラン、買い切りのPro Offlineプランがあります。',
          'ダウンロードページではMac版に「新着」の表示があります。Windows版には専用のダウンロードとMicrosoft Storeの掲載ページがあります。開発元は[ブログ](https://www.perfectmemory.ai/blog)で、Microsoft Recall、Screenpipe、Rewind、Granola、ChatGPT Computer Historyとの比較記事も公開しています。これらは開発元自身の見解で、ここでは評価していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Perfect Memory AIはWindowsとMacでダブルクリックでインストールできます。PromptQuorumは2026年12月22日にLinux版とウェブ版の記載を見つけられませんでした。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': 'Windows', '入手方法': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f)または[MSIインストーラー](https://www.perfectmemory.ai/download/windows)。Windows 10と11' },
          { '項目': 'macOS', '入手方法': '[DMGダウンロード](https://www.perfectmemory.ai/download)。macOS 14以降、Apple Silicon（M1以降）' },
          { '項目': '無料プラン', '入手方法': '$0。AIアシスト月10回、AI会議月30回' },
          { '項目': 'Pro', '入手方法': '月額$15（年払い）' },
          { '項目': 'Pro Offline', '入手方法': '$79の買い切り。自分のAIを使用' },
          { '項目': '学生', '入手方法': '50％割引：開発元に連絡' },
          { '項目': '公式サイト', '入手方法': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { '項目': 'プライバシーポリシー', '入手方法': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { '項目': '利用規約', '入手方法': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { '項目': 'ソースコード', '入手方法': '非公開' },
        ],
        note: '2026年12月22日に読み取ったバージョン：開発元の[リリースフィード](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28)では、Mac版の安定版は0.17.25（2026年10月17日公開）、Mac版ベータは0.17.28（2026年12月22日公開のプレリリース）です。Windows版では、[Microsoft Storeの掲載ページ](https://apps.microsoft.com/detail/xp9m33wlfs472f)にパッケージの2026年12月9日の更新、10件の評価で3.9、対応言語は英語のみと表示されています。MSIリンクは現在4.5.135というフォルダーを返しますが（2026年10月30日は4.0.187）、これがアプリのバージョンかどうかはサイトに記載がありません。価格は開発元が示す米ドルの金額で、換算していません。開発元のブログ記事にはProが年払いで月額$15、月払いなら$19とありますが、料金ページに載っているのは年払いの$15だけです。リリースノートとブログにはiPhoneアプリへの言及がありますが、PromptQuorumは2026年12月22日にApp Storeの掲載ページを見つけられませんでした。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '使い始める手順',
        content: [
          '**手順は提供元のインストールガイドに沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'Windowsではインストーラーを実行し、Macではディスクイメージを開いてPerfect Memoryを「アプリケーション」へドラッグします。',
          },
          {
            title: '権限を許可する',
            whyItMatters: 'Macでは、これがないと何も記録されないため、まず画面収録を許可し、続いて会議の文字起こし用にマイクを許可します。',
          },
          {
            title: '使うAIを選ぶ',
            whyItMatters: '内蔵アシスタントを使うか、回答をパソコンに留めたい場合はOllama、LM Studio、Janを接続します。開発元の[2026年12月8日のブログ記事](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history)は、80億パラメータ以上のモデルを勧め、ローカルモデルでもアシスタントにはサインイン済みのアカウントが必要だと述べています。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて、2026年12月22日に読み取った開発元のウェブサイトまたはブログの内容で、独立したテストはしていません。**',
        ],
        items: [
          '**画面履歴の検索。** 画面上のテキストが読み取られてインデックス化され、キーワードや意味で検索し、アプリ・Webサイト・日付で絞り込めます。',
          '**会議の文字起こし。** Zoom、Google Meet、Teams、Slack、Webex、WhatsApp、MacではさらにFaceTimeの会議を認識し、自分の発言と聞こえた内容を、ボットが通話に参加することなく文字起こしします。[2026年12月11日のブログ記事](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot)によると、文字起こしにはWindowsでWhisper、MacでParakeetを使い、文字起こしは自分と他の参加者を区別しますが他の参加者の名前は付けず、音声は文字起こし後に削除されます。',
          '**AIアシスタント。** 見たこと、話したこと、聞いたことについて質問できます。有料プランではスタンドアップ更新、1対1面談のアジェンダ案、デイリーブリーフ、リサーチ要約が加わります。料金ページはProを「unlimited everything with GPT-5.6」と説明しています。',
          '**MCPツール。** 接続したアシスタントは、search_history、get_moment、get_timeline、search_meetings、get_meeting、get_transcriptの6つのツールで履歴を読めます。[MCPページ](https://www.perfectmemory.ai/mcp)にはClaude Desktop、Claude Code、ChatGPT、Codex CLIが挙がっており、どのMCPクライアントでも動作するとあります。',
        ],
        note: '無料プランには、無制限の検索、録画、文字起こし、MCP呼び出しが含まれます。上限はAIアシストとAI会議にかかります。2026年12月8日のブログ記事によると、ローカルモデルも他のモデルと同じようにこの上限に数えられます。',
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルかクラウドか：データの流れとプライバシー',
        content: [
          '**開発元によると、スクリーンショット、そこから読み取った文字、会議の文字起こしは自分のパソコン上で作られて保存され、録画はアップロードされません。** 2026年6月30日付の[プライバシーポリシー](https://www.perfectmemory.ai/privacy)は、初期設定ではスクリーンショット、動画、音声は端末の外に出ないと述べています。利用状況の分析とクラッシュレポートはオフにできます。ポリシーは分析パートナーとしてVercel、AppCenter、Sentry、Fathom、Segmentを挙げ、データは米国に保存されるとしています。',
          '**AIの回答がハイブリッドの部分です。** Ollama、LM Studio、Janでパソコン上のモデルにアシスタントを向ければ、質問はそこで答えられると開発元は述べています。内蔵AIでは、質問と必要な履歴の一部が開発元のサーバーを通ってAIプロバイダーに届きます。ポリシーはそれをOpenAIとしており、開発元のPrivate by designページによればアカウント情報は含まれませんが、その処理がどこで行われるかは記載がありません。開発元のブログによると、AIリクエストの件数（種類とプロバイダー別で、内容は含まない）も同社のサーバーに送られます。',
          'ClaudeやChatGPTとの接続は、有効にするまでオフです。アシスタントが要求すると、クラウドのリレーが要求をパソコンに渡して結果を返し、どちらも保存しません。内容はその後、そのアシスタントの提供元に、その提供元の規約のもとで届きます。画面履歴、会議、またはその両方のどれを読ませるかは自分で選べます。ブログによると、iPhoneアプリも同じリレーを通じて履歴にアクセスします。',
          '提供元によれば、Macでは各スクリーンショットがAES-256で暗号化され、鍵はキーチェーンに保管されます。Windowsでは認識されたテキストを含むデータベースが自動で暗号化され、スクリーンショットも設定で暗号化できます。検索インデックスはアプリでは暗号化されないため、FileVaultやBitLockerに頼ることになります。プライベートブラウズのウィンドウでは記録が一時停止し、パスワードマネージャーなどのアプリを除外でき、直近15分または全データを削除できます。',
          '2026年6月30日施行の[利用規約](https://www.perfectmemory.ai/terms)は、Perfect Memory LLCをオレゴン州ヒルズボロの住所で示し、準拠法はコロラド州法、利用は18歳以上、拘束力のある仲裁を定めています。同意については、開発元の[法令順守のページ](https://www.perfectmemory.ai/support/meetings/legal-compliance)が、通話の参加者には文字起こしが知らされないと述べ、「自分の代わりにメモを取るツールを使っています」と伝えることを勧めたうえで、法的助言ではないとしています。同ページによると、米国の約12の州では、まず全員の同意が必要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは提供元の表明であり、監査結果ではありません。ソースコードも公開されておらず、PromptQuorumはアプリの通信を調べていません。画面や会議の記録には他の人の情報が含まれることがあるため、ご自身の状況での同意に関するルールを確認してください。これは法的助言ではありません。',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'ディスク・CPU・対応言語の数値',
        content: [
          '**以下の数値はすべて、2026年12月22日に読み取った開発元のサポートページまたはブログの記述で、PromptQuorumは一つも計測していません。**',
        ],
        items: [
          '**ディスク。** [ストレージのページ](https://www.perfectmemory.ai/support/storage-resources/storage-requirements)は、一般的な使用で月約9GBとし、4Kディスプレイでは約3倍かかると述べています。',
          '**CPU。** [CPUのページ](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization)によると、文字認識はCPUの約7％を使い、アプリが使うのは最大でも1コアです。',
          '**バッテリー。** バッテリー駆動中は記録データの処理が一時停止します。スクリーンショットの撮影と暗号化は続きますが、処理が再開するまで検索はできません。',
          '**撮影間隔。** [サポートページ](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken)は、スクリーンショットは平均7秒ごとで、範囲は0.6秒から1時間と述べています。2026年12月8日のブログ記事は、15秒ごととアプリ切り替え時としています。PromptQuorumはこの二つを一致させられませんでした。',
          '**履歴の保持期間。** 会議メモの記事によると、文字起こしは初期設定で3か月保持され、より長くも選べます。',
          '**対応言語。** Macのエンジン（Parakeet）について記事は、英語、ドイツ語、フランス語、スペイン語、ポーランド語、ウクライナ語を含む欧州の25言語を挙げています。Windowsのエンジン（Whisper）は「最も広く話されている言語」とあるだけで一覧はありません。Microsoft Storeの掲載ページでは対応言語は英語のみで、PromptQuorumが読んだ範囲に日本語の文字起こし対応の記載はありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**見たものを見失いがちな人**で、画面履歴全体を1つの検索ボックスで探したい人。',
          '**会議の多い人**で、ボットを通話に入れずに文字起こしが欲しい人。',
          '**Ollama、LM Studio、Janを使う人**で、ローカルモデルに自分の履歴について答えさせたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**ローカルモデルでの結果。** PromptQuorumはローカルモデルをこのアプリと組み合わせて動かしていないため、回答品質、速度、必要なハードウェアは不明です。サイトにはOS以外のシステム要件の記載がありません。',
          '**セキュリティと監査。** ソースコードも独立した監査も公開されていません。PromptQuorumは設立国の記載を読み取れず、OpenAIの処理がどこで行われるかも記載がありません。',
          '**Windows版のバージョン。** 2026年12月22日、MSIリンクは4.5.135というフォルダーを返しましたが、これがアプリのバージョンかどうかはサイトに記載がありません。Mac版は初期の0.x番号で、最近もプレリリース版が出ています。',
          '**Pro Offlineの範囲。** ページには更新と新機能の生涯提供とありますが、その横にもう一つ見出しのない機能一覧があり、PromptQuorumはそれらが含まれるのか判断できませんでした。',
          '**記録の品質とコスト。** 文字認識の精度、会議の文字起こしの品質、上記のディスク・CPU・バッテリーの数値は未検証です。',
          '**独立した報道。** PromptQuorumは2026年12月22日に、実際に試した独立レビューを見つけられませんでした。英語、韓国語、日本語、ドイツ語での検索で見つかったのは、ToolMage、INITE Atlas、EliteAI.tools、Product Huntの掲載ページで、開発元の主張を繰り返す内容でした。ほかの複数のディレクトリサイトは自動アクセスを拒否したため、読み取れていません。',
          '**iPhoneアプリ。** リリースノートとブログにiPhoneアプリへの言及がありますが、PromptQuorumは2026年12月22日にApp Storeの掲載ページを見つけられませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Screenpipe](/ja/power-local-llm/screenpipe-review)', '対応プラットフォーム': 'macOS、Windows、Linux', '価格／ライセンス': '1台は無料／ソース公開型', '主な違い': '画面と音声をローカルで記録し、AIエージェントがREST APIとMCPで検索できる' },
          { 'アプリ': '[Dayflow](/ja/power-local-llm/dayflow-review)', '対応プラットフォーム': 'macOS', '価格／ライセンス': '無料プラン、Pro月額$20／MIT', '主な違い': 'スクリーンショットを一日の作業タイムラインにする。分析はOllama、LM Studio、または自分のAPIキーで' },
          { 'アプリ': '[Anarlog](/ja/power-local-llm/anarlog-review)', '対応プラットフォーム': 'macOS、Windows、Linux', '価格／ライセンス': '無料プラン／MIT', '主な違い': 'ボットなしでデバイス上に録音するオープンソースの議事メモアプリ。ローカルAIもクラウドAIも選べる' },
          { 'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)', '対応プラットフォーム': 'Windows、macOS', '価格／ライセンス': '無料のCommunity Edition／MIT', '主な違い': 'セルフホスト型の議事録ツール。文字起こしはローカル、要約はOllama経由' },
        ],
        note: '各行はリンク先のPromptQuorumのレビューに基づきます。現在の価格、ライセンス、対応プラットフォームは各アプリの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'OpenAIにデータを送らずに使えますか？',
            a: '提供元によれば可能です。アシスタントを自分のPCで動くモデルに向けます。そのモデルを動かせるハードウェアが必要で、PromptQuorumは結果を検証していません。',
          },
          {
            q: '$79のPro Offlineで何が得られますか？',
            a: '料金ページは、自分のAIが必要な買い切りとして説明し、更新と新機能の生涯提供を挙げています。ページ内のもう一つの機能一覧には見出しがなく、PromptQuorumはそれらが含まれるのか判断できませんでした。',
          },
          {
            q: '記録したものを削除できますか？',
            a: '提供元によれば、直近15分または全データを数回のクリックで削除でき、アプリを記録対象から除外できます。検索インデックスも同時に消えるかどうかは記載がありません。',
          },
          {
            q: 'ディスクをどのくらい使いますか？',
            a: '2026年12月22日に読み取った開発元のストレージのページは、一般的な使用で月約9GB、4Kディスプレイではその約3倍としています。PromptQuorumは計測していません。',
          },
          {
            q: '会議の相手は文字起こしされていることを知りますか？',
            a: '開発元の法令順守のページによると、誰にも知らされません。アプリはゲストも録画の表示も追加しません。通話の冒頭で伝えることを勧めていますが、法的助言ではないとしています。同意のルールは場所によって異なります。',
          },
          {
            q: '会議の文字起こしは日本語に対応していますか？',
            a: '2026年12月11日の開発元のブログ記事によると、Macのエンジンは英語、ドイツ語、フランス語、スペイン語、ポーランド語、ウクライナ語を含む欧州の25言語に対応し、WindowsのWhisperは「最も広く話されている言語」とあるだけで一覧はありません。Microsoft Storeの掲載ページは英語のみで、PromptQuorumが読んだ範囲に日本語の記載はありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Perfect Memory AIは、WindowsとMacで画面と会議を検索できる記録にする、活発に更新されているアプリです。試せる無料プランがあり、Ollama、LM Studio、JanによるローカルAIへの手順も文書化されています。一方、既定のAIの経路はプライバシーポリシーによれば開発元のサーバーを通ってOpenAIに届き、コードは非公開で、利用規約は個人的かつ非商用のライセンスを付与し、Windows版のアプリのバージョンは示されておらず、PromptQuorumは実際に試した独立レビューを見つけられず、プライバシー、精度、リソースに関する主張はここでは確認できませんでした。自分のローカルモデルを接続し、先に無料プランを試せる人に向いています。機密性の高い資料を扱う人は、記録を始める前にプライバシーポリシーと暗号化の説明を読んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Perfect Memory AIのウェブサイト](https://www.perfectmemory.ai)、[MCPページ](https://www.perfectmemory.ai/mcp)、[ブログ](https://www.perfectmemory.ai/blog)：機能と比較記事。2026年12月22日に読み取った。',
          '[料金](https://www.perfectmemory.ai/pricing)と[Pro Offlineの料金](https://www.perfectmemory.ai/pricing/pro-offline)：プランと買い切り。2026年12月22日に読み取った。',
          '[Private by design](https://www.perfectmemory.ai/private-by-design)：ローカルAI、暗号化、記録の制御。2026年12月22日に読み取った。',
          '[プライバシーポリシー](https://www.perfectmemory.ai/privacy)（2026年6月30日付）と[利用規約](https://www.perfectmemory.ai/terms)（2026年6月30日施行）：データ収集、第三者、ライセンス、準拠法。2026年12月22日に読み取った。',
          '[ストレージ](https://www.perfectmemory.ai/support/storage-resources/storage-requirements)、[CPU使用率](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization)、[スクリーンショットの頻度](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken)、[法令順守](https://www.perfectmemory.ai/support/meetings/legal-compliance)のサポートページ：リソースの数値と同意に関する注記。2026年12月22日に読み取った。',
          '開発元のブログ記事、[2026年12月8日](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history)（ローカルモデル）と[2026年12月11日](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot)（会議メモ）：2026年12月22日に読み取った。',
          '[ダウンロードページ](https://www.perfectmemory.ai/download)と[インストールガイド](https://www.perfectmemory.ai/support/getting-started/how-to-install)：プラットフォームと要件。2026年12月22日に読み取った。',
          '[Mac版リリースフィード](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases)：バージョン0.17.25と0.17.28とその日付。2026年12月22日に読み取った。[Microsoft Storeの掲載ページ](https://apps.microsoft.com/detail/xp9m33wlfs472f)：パッケージ更新、評価、言語。2026年12月22日に読み取った。',
          '第三者の掲載ページ（いずれも実機検証なし）：[ToolMage](https://www.toolmage.com/ja/tool/perfect-memory-ai/)、[INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai)、[EliteAI.tools](https://eliteai.tools/tool/perfect-memory)。2026年12月22日に読み取った。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Screenpipeレビュー](/ja/power-local-llm/screenpipe-review)：AIエージェント向けのMCPサーバーを備えた、画面と音声の記憶アプリ。',
          '[Anarlogレビュー](/ja/power-local-llm/anarlog-review) — ローカルAIとクラウドAIを選べるオープンソースの議事メモアプリ。',
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review) — ローカル要約に対応するセルフホスト型の議事録ツール。',
          '[音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 文字起こしツールのカテゴリ比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
          '[Dayflowレビュー](/ja/power-local-llm/dayflow-review)：スクリーンショットを一日の作業タイムラインにする無料プランありのMacアプリ。分析はOllama、LM Studio、または自分のAPIキーで行えます。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-pt.webp',
    title: 'Análise do Perfect Memory AI: memória de tela e reuniões com busca',
    seoTitle: 'Análise do Perfect Memory AI: tela e reuniões pesquisáveis',
    intro:
      'O Perfect Memory AI é um app para Windows e Mac da [Perfect Memory LLC](https://www.perfectmemory.ai) que, segundo o fabricante, registra o que aparece na sua tela e transcreve suas reuniões no seu próprio computador, para que você possa pesquisar e perguntar sobre elas depois. As respostas de IA só são locais se você conectar Ollama, LM Studio ou Jan; caso contrário, passam pelo servidor do fabricante. Esta análise se baseia no site, nos termos, na política de privacidade, nas páginas de suporte, no blog, na página da Microsoft Store e no feed de versões do fabricante, lidos em 22 de dezembro de 2026; o PromptQuorum não testou o app na prática.',
    metaDescription:
      'Análise do Perfect Memory AI: segundo o fabricante, app para Windows e Mac que grava tela e reuniões. IA local só com Ollama, LM Studio ou Jan.',
    twitterDescription:
      'Análise do Perfect Memory AI: memória de tela e reuniões com busca para Windows e Mac. Segundo o fabricante, o registro é local; IA local só com Ollama, LM Studio ou Jan.',
    audience:
      'Pessoas que querem um registro pesquisável da tela e das reuniões e precisam saber o que roda localmente, o que vai para a nuvem e o que as fontes deixam em aberto.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise Perfect Memory AI',
    targetKeywords: [
      'análise perfect memory ai',
      'perfectmemory.ai',
      'gravação de tela local pesquisa',
      'transcrição de reuniões com ia windows mac',
      'alternativa ao rewind windows',
      'ollama app memória de tela',
      'mcp histórico de tela claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**O Perfect Memory AI é um app para Windows e Mac que, segundo o fabricante, registra sua tela e suas reuniões no seu próprio computador para torná-las pesquisáveis; a última versão, um beta para Mac, saiu em 22 de dezembro de 2026.** A IA pode rodar na nuvem.',
    quickAnswerTop: {
      pt: {
        question: 'O Perfect Memory AI é um app com LLM local?',
        answer:
          'Só se você configurá-lo assim. Segundo o fabricante, a gravação, o reconhecimento de texto e o reconhecimento de voz rodam no seu computador, mas a IA integrada envia sua pergunta pelo servidor do fabricante a um provedor de IA; apontando o assistente para um modelo no Ollama, LM Studio ou Jan, a resposta fica local.',
        bullets: [
          'O histórico de tela é lido como texto e pode ser pesquisado por palavra-chave ou significado.',
          'Reuniões no Zoom, Google Meet, Teams, Slack, Webex e WhatsApp são transcritas.',
          'Um assistente responde a perguntas sobre o que você viu, disse ou ouviu.',
          'Uma conexão MCP opcional permite que Claude, ChatGPT ou outros clientes MCP consultem seu histórico.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Perfect Memory AI?', anchor: 'what-is-perfect-memory' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Primeiros passos', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Local ou nuvem: fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Disco, CPU e idiomas', anchor: 'resources' },
      { label: 'Para quem é', anchor: 'who-should-use' },
      { label: 'O que não foi possível verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Perfect Memory AI é um app de código fechado para Windows e Mac que grava sua tela e suas reuniões no seu computador e deixa um assistente de IA responder a perguntas sobre elas.',
          },
          {
            type: 'plain-terms',
            text: 'Ele mantém um diário pesquisável do que você viu na tela e disse em reuniões; você decide se a IA que lê esse diário roda na sua máquina ou na nuvem.',
          },
        ],
        items: [
          'Manutenção: segundo o [feed de versões](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) do fabricante, o beta 0.17.28 para Mac saiu em 22 de dezembro de 2026 e a última versão estável para Mac, a 0.17.25, em 17 de outubro de 2026, então não se aplica aviso de projeto parado.',
          'Custo: segundo as [páginas de preços](https://www.perfectmemory.ai/pricing), um plano gratuito, o Pro a $15 por mês cobrado anualmente e o plano Pro Offline de pagamento único por $79 para quem traz a própria IA.',
          'Plataformas: Windows 10 e 11, e macOS 14 ou posterior em Apple Silicon.',
          'Fabricante: Perfect Memory LLC, sem código-fonte publicado; os [termos](https://www.perfectmemory.ai/terms) concedem uma licença "somente para o seu uso pessoal e não comercial".',
          'Integrações: uma conexão MCP opcional com seis ferramentas para Claude, ChatGPT e outros assistentes, desativada por padrão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site, nos termos, na política de privacidade, nas páginas de suporte, no blog, na página da Microsoft Store e no feed de versões do fabricante, lidos em 22 de dezembro de 2026. O PromptQuorum não instalou nem mediu o app, então a qualidade da captura, a precisão da busca e os resultados com modelos locais não são avaliados.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'O que é o Perfect Memory AI?',
        content: [
          '**O Perfect Memory AI registra sua tela e suas reuniões em um PC com Windows ou em um Mac, lê o texto da tela e permite pesquisar e consultar esse histórico.** O fabricante, Perfect Memory LLC, o apresenta como um jeito de perguntar sobre “tudo o que você viu, disse ou ouviu”. Ele é oferecido em um plano gratuito, um plano Pro anual e um plano Pro Offline de pagamento único.',
          'O app para Mac aparece marcado como novo na página de download. O app para Windows tem download próprio e uma página na Microsoft Store. O fabricante também publica em seu [blog](https://www.perfectmemory.ai/blog) comparativos com Microsoft Recall, Screenpipe, Rewind, Granola e ChatGPT Computer History; são opiniões do próprio fabricante e não foram avaliadas aqui.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Perfect Memory AI se instala com um duplo clique no Windows e no Mac; o PromptQuorum não encontrou versão para Linux nem web listada em 22 de dezembro de 2026.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          { 'Opção': 'Windows', 'Como obter': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) ou [instalador MSI](https://www.perfectmemory.ai/download/windows); Windows 10 e 11' },
          { 'Opção': 'macOS', 'Como obter': '[Download DMG](https://www.perfectmemory.ai/download); macOS 14+, Apple Silicon (M1 ou mais novo)' },
          { 'Opção': 'Plano gratuito', 'Como obter': '$0; 10 auxílios de IA e 30 reuniões de IA por mês' },
          { 'Opção': 'Pro', 'Como obter': '$15 por mês, cobrado anualmente' },
          { 'Opção': 'Pro Offline', 'Como obter': '$79 em pagamento único; traga sua IA' },
          { 'Opção': 'Estudantes', 'Como obter': '50% de desconto: escreva ao fabricante' },
          { 'Opção': 'Site', 'Como obter': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { 'Opção': 'Privacidade', 'Como obter': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { 'Opção': 'Termos', 'Como obter': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { 'Opção': 'Código-fonte', 'Como obter': 'Não publicado' },
        ],
        note: 'Versões lidas em 22 de dezembro de 2026: Mac estável 0.17.25 (publicada em 17 de outubro de 2026) e beta para Mac 0.17.28, uma pré-versão publicada em 22 de dezembro de 2026, no [feed de versões](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28) do fabricante. No Windows, a [página da Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) mostra uma atualização do pacote em 9 de dezembro de 2026, nota 3,9 em 10 avaliações e o inglês como único idioma listado; o link MSI agora serve uma pasta chamada 4.5.135 (era 4.0.187 em 30 de outubro de 2026), mas o site não diz se é a versão do app. Os preços são os valores em dólares americanos do fabricante, lidos em 22 de dezembro de 2026, e não foram convertidos; uma postagem do blog do fabricante cita o Pro a $15 por mês cobrado anualmente ou $19 cobrado mensalmente; a página de preços lista apenas os $15 com cobrança anual. As notas de versão e o blog também mencionam um app para iPhone, mas o PromptQuorum não encontrou página na App Store em 22 de dezembro de 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Primeiros passos',
        content: [
          '**Os passos seguem o guia de instalação do fabricante; o PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Instale o app',
            whyItMatters: 'Execute o instalador do Windows ou abra a imagem de disco do Mac e arraste o Perfect Memory para Aplicativos.',
          },
          {
            title: 'Conceda as permissões',
            whyItMatters: 'No Mac, permita primeiro a Gravação de Tela, pois sem ela nada é capturado, e depois o Microfone para as transcrições de reuniões.',
          },
          {
            title: 'Escolha sua IA',
            whyItMatters: 'Use o assistente integrado, ou conecte Ollama, LM Studio ou Jan se quiser que as respostas fiquem no seu computador. A [postagem do blog do fabricante de 8 de dezembro de 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) recomenda um modelo de pelo menos 8 bilhões de parâmetros e diz que o assistente exige uma conta conectada mesmo com um modelo local.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou do blog do fabricante, lidos em 22 de dezembro de 2026; nenhum foi testado de forma independente.**',
        ],
        items: [
          '**Busca no histórico de tela.** O texto da sua tela é lido e indexado, para você pesquisar por palavra-chave ou significado e filtrar por app, site e data.',
          '**Transcrições de reuniões.** O app reconhece reuniões no Zoom, Google Meet, Teams, Slack, Webex e WhatsApp, e no Mac também o FaceTime, e transcreve o que você diz e ouve, sem bot entrando na chamada. Segundo a [postagem de 11 de dezembro de 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot), a transcrição usa Whisper no Windows e Parakeet no Mac, a transcrição separa você das outras pessoas sem nomeá-las, e o áudio é apagado depois de transcrito.',
          '**Assistente de IA.** Pergunte sobre o que você viu, disse ou ouviu; os planos pagos acrescentam atualizações para reuniões diárias, sugestões de pauta para reuniões individuais, um resumo do dia e resumos de pesquisa. A página de preços descreve o Pro como “unlimited everything with GPT-5.6”.',
          '**Ferramentas MCP.** Assistentes conectados podem chamar seis ferramentas, search_history, get_moment, get_timeline, search_meetings, get_meeting e get_transcript, para ler seu histórico. A [página de MCP](https://www.perfectmemory.ai/mcp) cita Claude Desktop, Claude Code, ChatGPT e Codex CLI e diz que qualquer cliente MCP funciona.',
        ],
        note: 'O plano gratuito inclui busca, gravações, transcrições e chamadas MCP ilimitadas; os limites valem para os auxílios de IA e as reuniões de IA. Segundo a postagem do blog de 8 de dezembro de 2026, um modelo local conta para esses limites como qualquer outro.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local ou nuvem: fluxo de dados e privacidade',
        content: [
          '**Segundo o fabricante, as capturas de tela, o texto lido delas e as transcrições de reuniões são geradas e guardadas no seu próprio computador, e as gravações não são enviadas.** A [política de privacidade](https://www.perfectmemory.ai/privacy), datada de 30 de junho de 2026, diz que, por padrão, nenhuma captura, vídeo ou áudio sai do dispositivo. As análises de uso e os relatórios de falhas podem ser desativados; a política cita Vercel, AppCenter, Sentry, Fathom e Segment como parceiros de análise e diz que os dados ficam armazenados nos Estados Unidos.',
          '**As respostas de IA são a parte híbrida.** Se você apontar o assistente para um modelo no seu computador por Ollama, LM Studio ou Jan, o fabricante diz que as perguntas são respondidas ali. Com a IA integrada, sua pergunta e as partes do histórico de que ela precisa passam pelo servidor do fabricante até o provedor de IA, que a política nomeia como OpenAI (segundo a página Private by design do fabricante, sem os dados da sua conta); onde esse processamento ocorre não é informado. Segundo o blog do fabricante, uma contagem das solicitações de IA, por tipo e provedor mas sem conteúdo, também é enviada ao servidor dele.',
          'A conexão com Claude e ChatGPT fica desligada até você ativá-la. Quando um assistente pede, um relé na nuvem repassa a solicitação ao seu computador e devolve o resultado sem guardar nenhum dos dois; o conteúdo chega então ao provedor desse assistente sob os termos dele. Você escolhe se ele pode ler o histórico de tela, as reuniões ou ambos. Segundo o blog, o app para iPhone acessa seu histórico pelo mesmo relé.',
          'Segundo o fabricante, no Mac, cada captura é criptografada com AES-256 e a chave fica no Chaveiro; no Windows, o banco de dados, inclusive o texto reconhecido, é criptografado automaticamente e as capturas podem ser criptografadas nos Ajustes. O índice de busca não é criptografado pelo app e depende do FileVault ou do BitLocker. A gravação pausa em janelas de navegação privada, apps como um gerenciador de senhas podem ser excluídos, e você pode apagar os últimos 15 minutos ou tudo.',
          'Os [termos](https://www.perfectmemory.ai/terms), em vigor desde 30 de junho de 2026, nomeiam a Perfect Memory LLC com endereço em Hillsboro, Oregon, são regidos pela lei do Colorado, exigem idade mínima de 18 anos e preveem arbitragem vinculante. Sobre consentimento, a [página jurídica do fabricante](https://www.perfectmemory.ai/support/meetings/legal-compliance) diz que ninguém na chamada é avisado da transcrição, sugere dizer “Uso uma ferramenta que faz anotações para mim” e afirma que não é aconselhamento jurídico. A página acrescenta que cerca de uma dúzia de estados dos EUA exigem antes o acordo de todos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante, não resultados de auditoria, e não há código-fonte publicado. O PromptQuorum não inspecionou o tráfego de rede do app. Gravar telas e reuniões pode captar informações de outras pessoas, então verifique as regras de consentimento do seu caso; isto não é aconselhamento jurídico.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'Disco, CPU e idiomas',
        content: [
          '**Cada número abaixo é uma declaração do próprio fabricante em suas páginas de suporte ou no blog, lida em 22 de dezembro de 2026; o PromptQuorum não mediu nenhum deles.**',
        ],
        items: [
          '**Disco.** A [página de armazenamento](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) coloca o uso típico em cerca de 9 GB por mês e diz que uma tela 4K usa cerca de três vezes mais.',
          '**CPU.** Segundo a [página de CPU](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), o reconhecimento de texto usa cerca de 7% da CPU e o app usa no máximo um núcleo.',
          '**Bateria.** Com a bateria, o processamento dos dados gravados é pausado; as capturas continuam e são criptografadas, mas só ficam pesquisáveis quando o processamento volta.',
          '**Frequência das capturas.** A [página de suporte](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) diz que as capturas são feitas a cada 7 segundos em média, numa faixa de 0,6 segundo a 1 hora; a postagem do blog de 8 de dezembro de 2026 diz a cada 15 segundos e a cada troca de app. O PromptQuorum não conseguiu conciliar os dois valores.',
          '**Histórico mantido.** Segundo a postagem sobre notas de reuniões, as transcrições ficam 3 meses por padrão e você pode escolher mais tempo.',
          '**Idiomas.** Para o motor do Mac, o Parakeet, a postagem lista 25 idiomas europeus, entre eles inglês, alemão, francês, espanhol, polonês e ucraniano; para o Whisper no Windows diz “os idiomas mais falados”, sem lista. A página da Microsoft Store mostra o inglês como único idioma.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Quem perde o fio do que viu** e quer uma única caixa de busca para todo o histórico de tela.',
          '**Quem vive em reuniões** e quer transcrições sem bot na chamada.',
          '**Usuários de Ollama, LM Studio ou Jan** que querem que um modelo local responda a perguntas sobre o próprio histórico.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não foi possível verificar',
        items: [
          '**Resultados com modelos locais.** O PromptQuorum não executou nenhum modelo local com o app, então qualidade das respostas, velocidade e hardware necessário são desconhecidos; o site não informa requisitos de sistema além do sistema operacional.',
          '**Segurança e auditorias.** Não há código-fonte nem auditoria independente publicados. O PromptQuorum não leu nenhuma indicação do país de constituição, e não se informa onde ocorre o processamento da OpenAI.',
          '**Versão do Windows.** O link MSI serviu em 22 de dezembro de 2026 uma pasta chamada 4.5.135, e o site não diz se é a versão do app. O app para Mac traz números de versão 0.x iniciais e compilações pré-lançamento recentes.',
          '**Alcance do Pro Offline.** A página menciona atualizações e novidades vitalícias, mas uma segunda lista de recursos não tem título, então o PromptQuorum não soube dizer se esses extras estão incluídos.',
          '**Qualidade de captura e custo.** A precisão do reconhecimento de texto, a qualidade das transcrições e os números de disco, CPU e bateria acima não foram testados.',
          '**Cobertura independente.** O PromptQuorum não encontrou nenhuma análise independente baseada em testes práticos em 22 de dezembro de 2026. Buscas em inglês, coreano, japonês e alemão retornaram fichas de diretórios no ToolMage, INITE Atlas, EliteAI.tools e Product Hunt que repetem as afirmações do fabricante; vários outros diretórios recusaram o acesso automatizado e não foram lidos.',
          '**App para iPhone.** As notas de versão e o blog mencionam um app para iPhone, mas o PromptQuorum não encontrou página na App Store em 22 de dezembro de 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Screenpipe](/pt/power-local-llm/screenpipe-review)', 'Plataformas': 'macOS, Windows, Linux', 'Preço / licença': 'Grátis em um dispositivo / código disponível', 'Diferença principal': 'Registra tela e áudio localmente; agentes de IA pesquisam por API REST e MCP' },
          { 'App': '[Dayflow](/pt/power-local-llm/dayflow-review)', 'Plataformas': 'macOS', 'Preço / licença': 'Plano gratuito, Pro $20 por mês / MIT', 'Diferença principal': 'Transforma capturas em uma linha do tempo do dia de trabalho; análise com Ollama, LM Studio ou sua própria chave de API' },
          { 'App': '[Anarlog](/pt/power-local-llm/anarlog-review)', 'Plataformas': 'macOS, Windows, Linux', 'Preço / licença': 'Plano gratuito / MIT', 'Diferença principal': 'Bloco de notas de reuniões de código aberto, sem bot, que grava no seu dispositivo; IA local ou na nuvem' },
          { 'App': '[Meetily](/pt/power-local-llm/meetily-review)', 'Plataformas': 'Windows, macOS', 'Preço / licença': 'Edição Community gratuita / MIT', 'Diferença principal': 'Anotador de reuniões auto-hospedado; transcrição local, resumos via Ollama' },
        ],
        note: 'As linhas vêm das análises do PromptQuorum vinculadas; confirme o preço, a licença e as plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar sem enviar dados à OpenAI?',
            a: 'Sim, segundo o fabricante: aponte o assistente para um modelo que rode no seu próprio computador. Para isso você precisa de hardware capaz de executar esse modelo, e o PromptQuorum não testou o resultado.',
          },
          {
            q: 'O que o plano Pro Offline de $79 oferece?',
            a: 'A página de preços o descreve como um pagamento único que exige sua própria IA e menciona atualizações e novidades vitalícias. Uma segunda lista de recursos nessa página não tem título, então o PromptQuorum não soube dizer se esses extras estão incluídos.',
          },
          {
            q: 'Posso apagar o que foi gravado?',
            a: 'O fabricante diz que dá para apagar os últimos 15 minutos ou tudo com poucos cliques, e excluir apps da gravação. Não é informado se o índice de busca é limpo junto.',
          },
          {
            q: 'Quanto espaço em disco ele usa?',
            a: 'A página de armazenamento do fabricante, lida em 22 de dezembro de 2026, indica cerca de 9 GB por mês em uso típico e cerca de três vezes isso em uma tela 4K. O PromptQuorum não mediu.',
          },
          {
            q: 'Os outros participantes de uma reunião sabem que está transcrevendo?',
            a: 'Segundo a página jurídica do fabricante, ninguém é avisado: o app não adiciona convidado nem aviso de gravação. Ela sugere avisar no início da chamada e diz que não é aconselhamento jurídico; as regras de consentimento variam conforme o local.',
          },
          {
            q: 'Quais idiomas a transcrição de reuniões cobre?',
            a: 'Segundo a postagem do blog do fabricante de 11 de dezembro de 2026, o motor do Mac cobre 25 idiomas europeus, entre eles inglês, alemão, francês, espanhol, polonês e ucraniano, e o Whisper no Windows cobre “os idiomas mais falados”, sem lista. A página da Microsoft Store mostra apenas o inglês.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Perfect Memory AI é um jeito ativamente atualizado de ter um registro pesquisável da tela e das reuniões no Windows e no Mac, com um plano gratuito para testar e um caminho documentado para IA local com Ollama, LM Studio ou Jan. Em contrapartida, o caminho padrão da IA passa, segundo a política de privacidade, pelo servidor do fabricante até a OpenAI, o código é fechado, os termos concedem uma licença pessoal e não comercial, nenhuma versão do app para Windows é informada, o PromptQuorum não encontrou análise independente baseada em testes práticos, e nenhuma afirmação sobre privacidade, precisão ou uso de recursos pôde ser verificada aqui. Serve para quem está disposto a conectar o próprio modelo local e testar antes o plano gratuito; quem lida com material confidencial deve ler a política de privacidade e as notas de criptografia antes de gravar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Perfect Memory AI](https://www.perfectmemory.ai), sua [página de MCP](https://www.perfectmemory.ai/mcp) e seu [blog](https://www.perfectmemory.ai/blog) — recursos e comparativos, lidos em 22 de dezembro de 2026.',
          '[Preços](https://www.perfectmemory.ai/pricing) e [preços do Pro Offline](https://www.perfectmemory.ai/pricing/pro-offline) — planos e pagamento único, lidos em 22 de dezembro de 2026.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — IA local, criptografia e controles de gravação, lido em 22 de dezembro de 2026.',
          '[Política de privacidade](https://www.perfectmemory.ai/privacy) (datada de 30 de junho de 2026) e [termos](https://www.perfectmemory.ai/terms) (em vigor desde 30 de junho de 2026) — coleta de dados, terceiros, licença e lei aplicável, lidos em 22 de dezembro de 2026.',
          'Páginas de suporte sobre [armazenamento](https://www.perfectmemory.ai/support/storage-resources/storage-requirements), [uso de CPU](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), [frequência das capturas](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) e [conformidade legal](https://www.perfectmemory.ai/support/meetings/legal-compliance) — números de recursos e notas sobre consentimento, lidas em 22 de dezembro de 2026.',
          'Postagens do blog do fabricante de [8 de dezembro de 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) (modelos locais) e de [11 de dezembro de 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) (notas de reuniões) — lidas em 22 de dezembro de 2026.',
          '[Página de download](https://www.perfectmemory.ai/download) e [guia de instalação](https://www.perfectmemory.ai/support/getting-started/how-to-install) — plataformas e requisitos, lidos em 22 de dezembro de 2026.',
          '[Feed de versões para Mac](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — versões 0.17.25 e 0.17.28 e suas datas, lido em 22 de dezembro de 2026; [página da Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) — atualização do pacote, nota e idioma, lida em 22 de dezembro de 2026.',
          'Fichas de diretórios de terceiros, sem testes práticos: [ToolMage](https://www.toolmage.com/pt/tool/perfect-memory-ai/), [INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) e [EliteAI.tools](https://eliteai.tools/tool/perfect-memory), lidas em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Screenpipe](/pt/power-local-llm/screenpipe-review) — um app de memória de tela e áudio com servidor MCP para agentes de IA.',
          '[Análise do Anarlog](/pt/power-local-llm/anarlog-review) — um bloco de notas de reuniões de código aberto com IA local ou na nuvem à escolha.',
          '[Análise do Meetily](/pt/power-local-llm/meetily-review) — um anotador de reuniões auto-hospedado com resumos locais.',
          '[Ferramentas de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — a comparação de categoria para ferramentas de transcrição.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
          '[Análise do Dayflow](/pt/power-local-llm/dayflow-review) — um app para Mac com plano gratuito que transforma capturas em uma linha do tempo do dia de trabalho, com análise no Ollama, LM Studio ou na sua própria chave de API.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-ar.webp',
    title: 'مراجعة Perfect Memory AI: ذاكرة قابلة للبحث للشاشة والاجتماعات',
    seoTitle: 'مراجعة Perfect Memory AI: بحث في الشاشة والاجتماعات',
    intro:
      'Perfect Memory AI تطبيق لنظامي Windows وMac من [Perfect Memory LLC](https://www.perfectmemory.ai) يسجّل، بحسب الشركة المصنِّعة، ما يظهر على شاشتك ويفرّغ اجتماعاتك نصيًا على جهازك، لتتمكن لاحقًا من البحث فيها وطرح الأسئلة عنها. لا تبقى إجابات الذكاء الاصطناعي محلية إلا إذا ربطت Ollama أو LM Studio أو Jan؛ وإلا فإنها تمر عبر خادم الشركة. تستند هذه المراجعة إلى موقع الشركة وشروطها وسياسة الخصوصية وصفحات الدعم والمدونة وصفحة Microsoft Store وخلاصة الإصدارات، وقد قُرئت في 22 ديسمبر 2026؛ ولم يجرّب PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'مراجعة Perfect Memory AI: تطبيق Windows وMac يسجّل الشاشة والاجتماعات محليًا بحسب الشركة. الذكاء الاصطناعي محلي مع Ollama أو LM Studio أو Jan فقط.',
    twitterDescription:
      'مراجعة Perfect Memory AI: ذاكرة قابلة للبحث للشاشة والاجتماعات على Windows وMac. التسجيل محلي بحسب الشركة، والذكاء الاصطناعي محلي فقط مع Ollama أو LM Studio أو Jan.',
    audience:
      'من يريدون سجلًا قابلًا للبحث لشاشتهم واجتماعاتهم ويحتاجون إلى معرفة ما يعمل محليًا وما يصل إلى السحابة وما تتركه المصادر دون تأكيد.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Perfect Memory AI',
    targetKeywords: [
      'مراجعة perfect memory ai',
      'perfectmemory.ai',
      'تسجيل الشاشة محليًا والبحث',
      'تفريغ الاجتماعات بالذكاء الاصطناعي windows mac',
      'بديل rewind على windows',
      'ollama تطبيق ذاكرة الشاشة',
      'mcp سجل الشاشة claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AI تطبيق لنظامي Windows وMac يسجّل، بحسب الشركة المصنِّعة، شاشتك واجتماعاتك على جهازك لتصبح قابلة للبحث؛ وأحدث إصدار منه، نسخة Mac تجريبية، صدر في 22 ديسمبر 2026.** وقد تعمل إجابات الذكاء الاصطناعي في السحابة.',
    quickAnswerTop: {
      ar: {
        question: 'هل Perfect Memory AI تطبيق بنموذج لغوي محلي؟',
        answer:
          'يعتمد على إعدادك. بحسب الشركة، يعمل التسجيل والتعرف على النص والتعرف على الكلام على جهازك، لكن الذكاء الاصطناعي المدمج يرسل سؤالك عبر خادم الشركة إلى مزوّد ذكاء اصطناعي؛ وإذا وجّهت المساعد إلى نموذج في Ollama أو LM Studio أو Jan بقيت الإجابة محلية.',
        bullets: [
          'يُقرأ سجل الشاشة نصًا ويمكن البحث فيه بالكلمة المفتاحية أو بالمعنى.',
          'تُفرَّغ نصيًا اجتماعات Zoom وGoogle Meet وTeams وSlack وWebex وWhatsApp.',
          'يجيب مساعد عن أسئلة حول ما رأيته أو قلته أو سمعته.',
          'يتيح اتصال MCP الاختياري لـ Claude أو ChatGPT أو عملاء MCP الآخرين الاستعلام عن سجلك.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو Perfect Memory AI؟', anchor: 'what-is-perfect-memory' },
      { label: 'طريقة الحصول عليه', anchor: 'get-it' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات المؤكدة من المصادر', anchor: 'key-features' },
      { label: 'محلي أم سحابي: تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'أرقام القرص والمعالج واللغات', anchor: 'resources' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم يتسنَّ التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI تطبيق مغلق المصدر لنظامي Windows وMac يسجّل شاشتك واجتماعاتك على جهازك ويدع مساعدًا بالذكاء الاصطناعي يجيب عن أسئلتك بشأنها.',
          },
          {
            type: 'plain-terms',
            text: 'يحتفظ بمفكرة قابلة للبحث لما رأيته على الشاشة وما قلته في الاجتماعات، وأنت من يقرر هل يعمل الذكاء الاصطناعي الذي يقرأ هذه المفكرة على جهازك أم في السحابة.',
          },
        ],
        items: [
          'الصيانة: بحسب [خلاصة الإصدارات](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) لدى الشركة، صدرت نسخة Mac التجريبية 0.17.28 في 22 ديسمبر 2026 وأحدث نسخة مستقرة لـ Mac، 0.17.25، في 17 أكتوبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: بحسب [صفحات الأسعار](https://www.perfectmemory.ai/pricing)، خطة مجانية، وخطة Pro بسعر $15 شهريًا تُدفع سنويًا، وخطة Pro Offline لمرة واحدة بسعر $79 لمن يأتي بذكائه الاصطناعي الخاص.',
          'المنصات: Windows 10 و11، وmacOS 14 أو أحدث على معالجات Apple Silicon.',
          'الشركة: Perfect Memory LLC، دون شيفرة مصدرية منشورة؛ وتمنح [شروطها](https://www.perfectmemory.ai/terms) ترخيصًا “لاستخدامك الشخصي غير التجاري فقط”.',
          'التكامل: اتصال MCP اختياري بست أدوات لـ Claude وChatGPT ومساعدين آخرين، وهو معطّل افتراضيًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى موقع الشركة وشروطها وسياسة الخصوصية وصفحات الدعم والمدونة وصفحة Microsoft Store وخلاصة الإصدارات، وقد قُرئت في 22 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يقِس أداءه، لذا لم تُقيَّم جودة التسجيل ودقة البحث ونتائج النماذج المحلية.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'ما هو Perfect Memory AI؟',
        content: [
          '**يسجّل Perfect Memory AI شاشتك واجتماعاتك على حاسوب Windows أو Mac، ويقرأ النص الظاهر على الشاشة، ويتيح لك البحث في هذا السجل والاستعلام عنه.** وتصفه الشركة Perfect Memory LLC بأنه وسيلة للسؤال عن “أي شيء رأيته أو قلته أو سمعته”. يُباع بخطة مجانية وخطة Pro سنوية وخطة Pro Offline لمرة واحدة.',
          'تُوسَم نسخة Mac بأنها جديدة في صفحة التنزيل. أما نسخة Windows فلها تنزيل خاص وصفحة في Microsoft Store. وتنشر الشركة أيضًا في [مدونتها](https://www.perfectmemory.ai/blog) مقالات مقارنة مع Microsoft Recall وScreenpipe وRewind وGranola وChatGPT Computer History؛ وهذه آراء الشركة نفسها ولم تُقيَّم هنا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُثبَّت Perfect Memory AI بنقرة مزدوجة على Windows وMac؛ ولم يجد PromptQuorum في 22 ديسمبر 2026 نسخة Linux أو نسخة ويب مدرجة.**',
        ],
        columns: ['الخيار', 'طريقة الحصول عليه'],
        rows: [
          { 'الخيار': 'Windows', 'طريقة الحصول عليه': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) أو [مثبّت MSI](https://www.perfectmemory.ai/download/windows)؛ Windows 10 و11' },
          { 'الخيار': 'macOS', 'طريقة الحصول عليه': '[تنزيل DMG](https://www.perfectmemory.ai/download)؛ macOS 14+، Apple Silicon (M1 أو أحدث)' },
          { 'الخيار': 'الخطة المجانية', 'طريقة الحصول عليه': '$0؛ 10 مساعدات ذكاء اصطناعي و30 اجتماعًا شهريًا' },
          { 'الخيار': 'Pro', 'طريقة الحصول عليه': '$15 شهريًا، تُدفع سنويًا' },
          { 'الخيار': 'Pro Offline', 'طريقة الحصول عليه': '$79 لمرة واحدة؛ بذكائك الاصطناعي الخاص' },
          { 'الخيار': 'الطلاب', 'طريقة الحصول عليه': 'خصم 50%: راسل الشركة' },
          { 'الخيار': 'الموقع الرسمي', 'طريقة الحصول عليه': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { 'الخيار': 'سياسة الخصوصية', 'طريقة الحصول عليه': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { 'الخيار': 'الشروط', 'طريقة الحصول عليه': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { 'الخيار': 'الشيفرة المصدرية', 'طريقة الحصول عليه': 'غير منشورة' },
        ],
        note: 'الإصدارات التي قُرئت في 22 ديسمبر 2026: نسخة Mac المستقرة 0.17.25 (نُشرت في 17 أكتوبر 2026) ونسخة Mac التجريبية 0.17.28، وهي إصدار تمهيدي نُشر في 22 ديسمبر 2026، على [خلاصة الإصدارات](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28) لدى الشركة. أما على Windows فتعرض [صفحة Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) تحديثًا للحزمة في 9 ديسمبر 2026 وتقييمًا 3.9 من 10 تقييمات واللغة الإنجليزية لغةً وحيدة مدرجة؛ ويقدّم رابط MSI الآن مجلدًا اسمه 4.5.135 (كان 4.0.187 في 30 أكتوبر 2026)، لكن الموقع لا يذكر هل هذا رقم إصدار التطبيق. الأسعار هي أرقام الشركة بالدولار الأمريكي، قُرئت في 22 ديسمبر 2026 ولم تُحوَّل؛ وتذكر مقالة في مدونة الشركة سعر Pro بـ $15 شهريًا عند الدفع سنويًا أو $19 عند الدفع شهريًا، بينما لا تدرج صفحة الأسعار سوى $15 مع الدفع السنوي. وتذكر ملاحظات الإصدار والمدونة تطبيق iPhone، لكن PromptQuorum لم يجد صفحة في App Store في 22 ديسمبر 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع الخطوات دليل التثبيت الصادر عن الشركة؛ ولم ينفذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'شغّل مثبّت Windows أو افتح صورة القرص على Mac واسحب Perfect Memory إلى مجلد التطبيقات.',
          },
          {
            title: 'امنح الأذونات',
            whyItMatters: 'على Mac اسمح أولًا بتسجيل الشاشة لأنه بدونه لا يُلتقط شيء، ثم بالميكروفون لتفريغ الاجتماعات نصيًا.',
          },
          {
            title: 'اختر الذكاء الاصطناعي',
            whyItMatters: 'استخدم المساعد المدمج، أو اربط Ollama أو LM Studio أو Jan إن أردت أن تبقى الإجابات على جهازك. توصي [مقالة مدونة الشركة بتاريخ 8 ديسمبر 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) بنموذج لا يقل عن 8 مليارات معامل، وتذكر أن المساعد يحتاج إلى حساب مسجَّل الدخول حتى مع نموذج محلي.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات المؤكدة من المصادر',
        content: [
          '**كل بند أدناه مصدره موقع الشركة أو مدونتها، وقد قُرئا في 22 ديسمبر 2026؛ ولم يُختبر أي منها اختبارًا مستقلًا.**',
        ],
        items: [
          '**البحث في سجل الشاشة.** يُقرأ النص الظاهر على شاشتك ويُفهرس، فيمكنك البحث بالكلمة المفتاحية أو بالمعنى والتصفية حسب التطبيق والموقع والتاريخ.',
          '**تفريغ الاجتماعات.** يتعرف التطبيق على اجتماعات Zoom وGoogle Meet وTeams وSlack وWebex وWhatsApp، وعلى FaceTime في Mac، ويفرّغ ما تقوله وما تسمعه دون أن ينضم روبوت إلى المكالمة. بحسب [مقالة 11 ديسمبر 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) يستخدم التفريغ Whisper على Windows وParakeet على Mac، ويميّز النص بينك وبين الآخرين دون تسميتهم، ويُحذف الصوت بعد التفريغ.',
          '**مساعد الذكاء الاصطناعي.** اسأل عما رأيته أو قلته أو سمعته؛ وتضيف الخطط المدفوعة تحديثات الاجتماع اليومي واقتراحات جدول اجتماعات الفرد مع مديره وموجزًا يوميًا وملخصات بحثية. وتصف صفحة الأسعار Pro بأنها “unlimited everything with GPT-5.6”.',
          '**أدوات MCP.** يمكن للمساعدين المتصلين استدعاء ست أدوات هي search_history وget_moment وget_timeline وsearch_meetings وget_meeting وget_transcript لقراءة سجلك. وتذكر [صفحة MCP](https://www.perfectmemory.ai/mcp) كلًا من Claude Desktop وClaude Code وChatGPT وCodex CLI، وتقول إن أي عميل MCP يعمل.',
        ],
        note: 'تتضمن الخطة المجانية بحثًا وتسجيلات وتفريغًا واستدعاءات MCP بلا حدود؛ وتنطبق الحدود على مساعدات الذكاء الاصطناعي واجتماعاته. وبحسب مقالة المدونة بتاريخ 8 ديسمبر 2026 يُحتسب النموذج المحلي ضمن هذه الحدود مثل أي نموذج آخر.',
      },
      privacy: {
        id: 'privacy',
        title: 'محلي أم سحابي: تدفق البيانات والخصوصية',
        content: [
          '**بحسب الشركة، تُنشأ لقطات الشاشة والنص المقروء منها وتفريغات الاجتماعات وتُخزَّن على جهازك، ولا ترفع الشركة التسجيلات.** وتذكر [سياسة الخصوصية](https://www.perfectmemory.ai/privacy)، المؤرَّخة في 30 يونيو 2026، أنه افتراضيًا لا تغادر أي لقطات شاشة أو فيديو أو صوت الجهاز. يمكن إيقاف تحليلات الاستخدام وتقارير الأعطال؛ وتدرج السياسة Vercel وAppCenter وSentry وFathom وSegment شركاء للتحليلات، وتقول إن البيانات تُخزَّن في الولايات المتحدة.',
          '**إجابات الذكاء الاصطناعي هي الجزء الهجين.** إذا وجّهت المساعد إلى نموذج على جهازك عبر Ollama أو LM Studio أو Jan، تقول الشركة إن الأسئلة تُجاب هناك. أما مع الذكاء الاصطناعي المدمج فيمرّ سؤالك والأجزاء اللازمة من سجلك عبر خادم الشركة إلى مزوّد الذكاء الاصطناعي الذي تسميه السياسة OpenAI (وتذكر صفحة Private by design لدى الشركة أنه يتلقاها دون بيانات حسابك)؛ ولا يُذكر أين تجري هذه المعالجة. وبحسب مدونة الشركة يُرسَل إلى خادمها أيضًا عدد طلبات الذكاء الاصطناعي، بحسب النوع والمزوّد دون المحتوى.',
          'اتصال Claude وChatGPT معطّل حتى تفعّله. وحين يطلب مساعد شيئًا، يمرّر مرحّل سحابي الطلب إلى جهازك ويعيد النتيجة دون الاحتفاظ بأي منهما؛ ثم يصل المحتوى إلى مزوّد ذلك المساعد بموجب شروطه الخاصة. وأنت تختار هل يقرأ سجل الشاشة أو الاجتماعات أو كليهما. وبحسب المدونة يصل تطبيق iPhone إلى سجلك عبر المرحّل نفسه.',
          'تذكر الشركة أنه على Mac تُشفَّر كل لقطة بـ AES-256 ويبقى المفتاح في سلسلة المفاتيح؛ وعلى Windows تُشفَّر قاعدة البيانات، بما فيها النص المعروف، تلقائيًا ويمكن تشفير اللقطات من الإعدادات. ولا يشفّر التطبيق فهرس البحث، فيعتمد على FileVault أو BitLocker. يتوقف التسجيل مؤقتًا في نوافذ التصفح الخاص، ويمكن استثناء تطبيقات مثل مدير كلمات المرور، ويمكنك حذف آخر 15 دقيقة أو كل شيء.',
          'تذكر [الشروط](https://www.perfectmemory.ai/terms)، السارية من 30 يونيو 2026، شركة Perfect Memory LLC بعنوان في هيلزبورو بولاية أوريغون، وتخضع لقانون ولاية كولورادو، وتشترط بلوغ 18 عامًا، وتنص على تحكيم ملزم. وبخصوص الموافقة، تقول [صفحة الامتثال القانوني لدى الشركة](https://www.perfectmemory.ai/support/meetings/legal-compliance) إن أحدًا في المكالمة لا يُبلَّغ بالتفريغ، وتقترح قول “أستخدم أداة تدوّن الملاحظات عني”، وتنص على أنها ليست استشارة قانونية. وتضيف الصفحة أن نحو اثنتي عشرة ولاية أمريكية تشترط أولًا موافقة الجميع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات من الشركة لا نتائج تدقيق، ولا توجد شيفرة مصدرية منشورة. لم يفحص PromptQuorum حركة شبكة التطبيق. قد يلتقط تسجيل الشاشات والاجتماعات معلومات عن أشخاص آخرين، فتحقق من قواعد الموافقة المناسبة لحالتك؛ وهذا ليس استشارة قانونية.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: 'أرقام القرص والمعالج واللغات',
        content: [
          '**كل رقم أدناه هو تصريح من الشركة نفسها في صفحات الدعم أو المدونة، قُرئ في 22 ديسمبر 2026؛ ولم يقس PromptQuorum أيًّا منها.**',
        ],
        items: [
          '**القرص.** تضع [صفحة التخزين](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) الاستخدام المعتاد عند نحو 9 غيغابايت شهريًا، وتقول إن شاشة 4K تستهلك نحو ثلاثة أضعاف ذلك.',
          '**المعالج.** بحسب [صفحة المعالج](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization)، يستهلك التعرف على النص نحو 7% من المعالج، ولا يستخدم التطبيق أكثر من نواة واحدة.',
          '**البطارية.** عند العمل على البطارية تتوقف معالجة البيانات المسجّلة مؤقتًا؛ وتستمر لقطات الشاشة وتُشفَّر، لكنها لا تصبح قابلة للبحث قبل استئناف المعالجة.',
          '**وتيرة لقطات الشاشة.** تقول [صفحة الدعم](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) إن اللقطات تُلتقط كل 7 ثوانٍ في المتوسط، في نطاق من 0.6 ثانية إلى ساعة؛ أما مقالة المدونة بتاريخ 8 ديسمبر 2026 فتقول كل 15 ثانية وعند كل تبديل للتطبيق. ولم يتمكن PromptQuorum من التوفيق بين الرقمين.',
          '**مدة حفظ السجل.** بحسب مقالة ملاحظات الاجتماعات، تُحفظ التفريغات 3 أشهر افتراضيًا ويمكنك اختيار مدة أطول.',
          '**اللغات.** بالنسبة إلى محرك Mac المسمى Parakeet تذكر المقالة 25 لغة أوروبية منها الإنجليزية والألمانية والفرنسية والإسبانية والبولندية والأوكرانية؛ وبالنسبة إلى Whisper على Windows تقول “أكثر اللغات تحدثًا” دون قائمة. وتعرض صفحة Microsoft Store الإنجليزية لغةً وحيدة.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يفقدون أثر ما رأوه** ويريدون مربع بحث واحدًا لكل سجل شاشتهم.',
          '**أصحاب الاجتماعات الكثيرة** الذين يريدون تفريغًا نصيًا دون بوت في المكالمة.',
          '**مستخدمو Ollama وLM Studio وJan** الذين يريدون أن يجيب نموذج محلي عن أسئلة تخص سجلهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم يتسنَّ التحقق منه',
        items: [
          '**نتائج النماذج المحلية.** لم يشغّل PromptQuorum أي نموذج محلي مع التطبيق، لذا فجودة الإجابات وسرعتها والعتاد المطلوب غير معروفة؛ ولا يذكر الموقع متطلبات نظام سوى نظام التشغيل.',
          '**الأمان والتدقيق.** لا توجد شيفرة مصدرية ولا تدقيق مستقل منشوران. ولم يقرأ PromptQuorum أي تصريح ببلد تأسيس الشركة، ولا يُذكر أين تجري معالجة OpenAI.',
          '**إصدار Windows.** قدّم رابط MSI في 22 ديسمبر 2026 مجلدًا اسمه 4.5.135، ولا يذكر الموقع هل هو رقم إصدار التطبيق. ويحمل تطبيق Mac أرقام إصدارات مبكرة 0.x وبناءات تمهيدية حديثة.',
          '**نطاق Pro Offline.** تذكر الصفحة تحديثات وميزات جديدة مدى الحياة، لكن قائمة ميزات ثانية فيها بلا عنوان، فلم يتمكن PromptQuorum من معرفة هل تلك الإضافات مشمولة.',
          '**جودة التسجيل والتكلفة.** لم تُختبر دقة التعرف على النص ولا جودة تفريغ الاجتماعات ولا أرقام القرص والمعالج والبطارية أعلاه.',
          '**التغطية المستقلة.** لم يجد PromptQuorum في 22 ديسمبر 2026 مراجعة مستقلة قائمة على تجربة عملية. أعادت عمليات البحث بالإنجليزية والكورية واليابانية والألمانية صفحات في أدلة مثل ToolMage وINITE Atlas وEliteAI.tools وProduct Hunt تكرر ما تقوله الشركة؛ ورفضت أدلة أخرى عدة الوصول الآلي فلم تُقرأ.',
          '**تطبيق iPhone.** تذكر ملاحظات الإصدار والمدونة تطبيق iPhone، لكن PromptQuorum لم يجد صفحة في App Store في 22 ديسمبر 2026.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': '[Screenpipe](/ar/power-local-llm/screenpipe-review)', 'المنصات': 'macOS وWindows وLinux', 'السعر / الترخيص': 'مجاني على جهاز واحد / مصدر متاح', 'الفرق الرئيسي': 'يسجّل الشاشة والصوت محليًا؛ ويبحث فيه وكلاء الذكاء الاصطناعي عبر REST API وMCP' },
          { 'التطبيق': '[Dayflow](/ar/power-local-llm/dayflow-review)', 'المنصات': 'macOS', 'السعر / الترخيص': 'خطة مجانية، وPro بـ $20 شهريًا / MIT', 'الفرق الرئيسي': 'يحوّل لقطات الشاشة إلى جدول زمني ليوم العمل؛ والتحليل عبر Ollama أو LM Studio أو مفتاح API الخاص بك' },
          { 'التطبيق': '[Anarlog](/ar/power-local-llm/anarlog-review)', 'المنصات': 'macOS وWindows وLinux', 'السعر / الترخيص': 'خطة مجانية / MIT', 'الفرق الرئيسي': 'دفتر ملاحظات اجتماعات مفتوح المصدر دون بوت يسجّل على جهازك؛ ذكاء اصطناعي محلي أو سحابي' },
          { 'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)', 'المنصات': 'Windows وmacOS', 'السعر / الترخيص': 'نسخة مجتمعية مجانية / MIT', 'الفرق الرئيسي': 'مدوّن اجتماعات ذاتي الاستضافة؛ تفريغ نصي محلي وملخصات عبر Ollama' },
        ],
        note: 'الصفوف مأخوذة من مراجعات PromptQuorum المرتبطة؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدامه دون إرسال بيانات إلى OpenAI؟',
            a: 'نعم، بحسب الشركة: وجّه المساعد إلى نموذج يعمل على حاسوبك. ستحتاج حينها إلى عتاد يستطيع تشغيل ذلك النموذج، ولم يختبر PromptQuorum النتيجة.',
          },
          {
            q: 'ماذا تقدّم خطة Pro Offline بسعر $79؟',
            a: 'تصفها صفحة الأسعار بأنها دفعة واحدة تتطلب ذكاءك الاصطناعي الخاص وتذكر تحديثات وميزات جديدة مدى الحياة. وقائمة ميزات ثانية في الصفحة بلا عنوان، فلم يتمكن PromptQuorum من معرفة هل تلك الإضافات مشمولة.',
          },
          {
            q: 'هل يمكنني حذف ما سُجّل؟',
            a: 'تقول الشركة إنه يمكن حذف آخر 15 دقيقة أو كل شيء ببضع نقرات، واستثناء تطبيقات من التسجيل. ولا يُذكر هل يُفرَّغ فهرس البحث معها.',
          },
          {
            q: 'كم من مساحة القرص يستهلك؟',
            a: 'تذكر صفحة التخزين لدى الشركة، التي قُرئت في 22 ديسمبر 2026، نحو 9 غيغابايت شهريًا في الاستخدام المعتاد ونحو ثلاثة أضعاف ذلك على شاشة 4K. ولم يقس PromptQuorum ذلك.',
          },
          {
            q: 'هل يعرف الآخرون في الاجتماع أنه يُفرَّغ نصيًا؟',
            a: 'بحسب صفحة الامتثال القانوني لدى الشركة لا يُبلَّغ أحد: فالتطبيق لا يضيف ضيفًا ولا شريط تسجيل. وتقترح إخبار الآخرين في بداية المكالمة وتنص على أنها ليست استشارة قانونية؛ وتختلف قواعد الموافقة بحسب المكان.',
          },
          {
            q: 'ما اللغات التي يغطيها تفريغ الاجتماعات؟',
            a: 'بحسب مقالة مدونة الشركة بتاريخ 11 ديسمبر 2026، يغطي محرك Mac 25 لغة أوروبية منها الإنجليزية والألمانية والفرنسية والإسبانية والبولندية والأوكرانية، ويغطي Whisper على Windows “أكثر اللغات تحدثًا” دون قائمة. وتعرض صفحة Microsoft Store الإنجليزية فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Perfect Memory AI طريقة محدَّثة بنشاط للحصول على سجل قابل للبحث لشاشتك واجتماعاتك على Windows وMac، مع خطة مجانية للتجربة ومسار موثّق نحو الذكاء الاصطناعي المحلي عبر Ollama أو LM Studio أو Jan. في المقابل، يمر مسار الذكاء الاصطناعي الافتراضي بحسب سياسة الخصوصية عبر خادم الشركة إلى OpenAI، والشيفرة مغلقة، وتمنح الشروط ترخيصًا شخصيًا غير تجاري، ولا يُذكر رقم إصدار لتطبيق Windows، ولم يجد PromptQuorum مراجعة مستقلة قائمة على تجربة عملية، ولم يمكن هنا التحقق من أي ادعاء يخص الخصوصية أو الدقة أو استهلاك الموارد. يناسب من يستعدون لربط نموذجهم المحلي وتجربة الخطة المجانية أولًا؛ ومن يتعاملون مع مواد سرية فعليهم قراءة سياسة الخصوصية وملاحظات التشفير قبل التسجيل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Perfect Memory AI](https://www.perfectmemory.ai) و[صفحة MCP](https://www.perfectmemory.ai/mcp) و[المدونة](https://www.perfectmemory.ai/blog) — الميزات ومقالات المقارنة، قُرئت في 22 ديسمبر 2026.',
          '[الأسعار](https://www.perfectmemory.ai/pricing) و[أسعار Pro Offline](https://www.perfectmemory.ai/pricing/pro-offline) — الخطط والدفعة الواحدة، قُرئت في 22 ديسمبر 2026.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — الذكاء الاصطناعي المحلي والتشفير وضوابط التسجيل، قُرئ في 22 ديسمبر 2026.',
          '[سياسة الخصوصية](https://www.perfectmemory.ai/privacy) (مؤرَّخة في 30 يونيو 2026) و[الشروط](https://www.perfectmemory.ai/terms) (سارية من 30 يونيو 2026) — جمع البيانات والأطراف الثالثة والترخيص والقانون الحاكم، قُرئت في 22 ديسمبر 2026.',
          'صفحات الدعم عن [التخزين](https://www.perfectmemory.ai/support/storage-resources/storage-requirements) و[استخدام المعالج](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization) و[وتيرة لقطات الشاشة](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken) و[الامتثال القانوني](https://www.perfectmemory.ai/support/meetings/legal-compliance) — أرقام الموارد وملاحظات الموافقة، قُرئت في 22 ديسمبر 2026.',
          'مقالات مدونة الشركة بتاريخ [8 ديسمبر 2026](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history) (النماذج المحلية) و[11 ديسمبر 2026](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot) (ملاحظات الاجتماعات) — قُرئت في 22 ديسمبر 2026.',
          '[صفحة التنزيل](https://www.perfectmemory.ai/download) و[دليل التثبيت](https://www.perfectmemory.ai/support/getting-started/how-to-install) — المنصات والمتطلبات، قُرئا في 22 ديسمبر 2026.',
          '[خلاصة إصدارات Mac](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — الإصداران 0.17.25 و0.17.28 وتاريخاهما، قُرئت في 22 ديسمبر 2026؛ [صفحة Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) — تحديث الحزمة والتقييم واللغة، قُرئت في 22 ديسمبر 2026.',
          'صفحات أدلة تابعة لجهات خارجية، دون تجربة عملية: [ToolMage](https://www.toolmage.com/en/tool/perfect-memory-ai/) و[INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) و[EliteAI.tools](https://eliteai.tools/tool/perfect-memory)، قُرئت في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Screenpipe](/ar/power-local-llm/screenpipe-review) — تطبيق لذاكرة الشاشة والصوت مع خادم MCP لوكلاء الذكاء الاصطناعي.',
          '[مراجعة Anarlog](/ar/power-local-llm/anarlog-review) — دفتر ملاحظات اجتماعات مفتوح المصدر مع خيار الذكاء الاصطناعي المحلي أو السحابي.',
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مدوّن اجتماعات ذاتي الاستضافة بملخصات محلية.',
          '[أدوات الصوت والتسجيلات الصوتية: مقارنة](/ar/power-local-llm/local-llm-voice-audio-compared) — مقارنة الفئة لأدوات التفريغ النصي.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
          '[مراجعة Dayflow](/ar/power-local-llm/dayflow-review) — تطبيق Mac بخطة مجانية يحوّل لقطات الشاشة إلى جدول زمني ليوم العمل، مع تحليل عبر Ollama أو LM Studio أو مفتاح API الخاص بك.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-zh.webp',
    title: 'Perfect Memory AI 评测：可搜索的屏幕与会议记忆应用',
    seoTitle: 'Perfect Memory AI 评测：可搜索屏幕与会议',
    intro:
      'Perfect Memory AI 是 [Perfect Memory LLC](https://www.perfectmemory.ai) 推出的 Windows 和 Mac 应用，据厂商称，它在你自己的电脑上记录屏幕内容并转写会议，方便日后搜索和提问。只有连接 Ollama、LM Studio 或 Jan 时，AI 回答才会留在本机；否则会经由厂商的服务器。本评测基于厂商网站、使用条款、隐私政策、支持页面、博客、Microsoft Store 页面和发布源，均读取于 2026 年 12 月 22 日；PromptQuorum 没有亲自实测该应用。',
    metaDescription:
      'Perfect Memory AI 评测：据厂商称，这是在本机记录屏幕和会议的 Windows 与 Mac 应用。仅在使用 Ollama、LM Studio 或 Jan 时，AI 回答才留在本地。',
    twitterDescription:
      'Perfect Memory AI 评测：Windows 和 Mac 上可搜索的屏幕与会议记忆。据厂商称记录在本地，仅连接 Ollama、LM Studio 或 Jan 时 AI 才在本地。',
    audience:
      '想把屏幕和会议变成可搜索记录，并需要弄清哪些部分在本地运行、哪些会进入云端、哪些内容来源并未确认的读者。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Perfect Memory AI 评测',
    targetKeywords: [
      'perfect memory ai 评测',
      'perfectmemory.ai',
      '本地屏幕录制 搜索',
      'ai 会议转写 windows mac',
      'rewind 替代 windows',
      'ollama 屏幕记忆 应用',
      'mcp 屏幕历史 claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**据厂商称，Perfect Memory AI 是一款 Windows 和 Mac 应用，在你自己的电脑上记录屏幕和会议，使其可被搜索；其最新构建是 Mac 测试版，发布于 2026 年 12 月 22 日。** 回答问题的 AI 可能在云端运行。',
    quickAnswerTop: {
      zh: {
        question: 'Perfect Memory AI 是本地 LLM 应用吗？',
        answer:
          '取决于你的设置。据厂商称，录制、文字识别和语音识别都在你的电脑上运行，但内置 AI 会把你的问题经厂商服务器发送给 AI 提供商；如果让助手指向 Ollama、LM Studio 或 Jan 中的模型，回答就留在本地。',
        bullets: [
          '屏幕历史会被读取为文本，可按关键词或语义搜索。',
          '可转写 Zoom、Google Meet、Teams、Slack、Webex 和 WhatsApp 中的会议。',
          '助手可回答关于你看到、说过或听到的内容的问题。',
          '可选的 MCP 连接让 Claude、ChatGPT 等 MCP 客户端查询你的历史记录。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Perfect Memory AI 是什么？', anchor: 'what-is-perfect-memory' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源已证实的功能', anchor: 'key-features' },
      { label: '本地还是云端：数据流向与隐私', anchor: 'privacy' },
      { label: '磁盘、CPU 与语言数据', anchor: 'resources' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI 是一款闭源的 Windows 和 Mac 应用，在你的电脑上记录屏幕和会议，并让 AI 助手回答关于这些内容的问题。',
          },
          {
            type: 'plain-terms',
            text: '它为你看过的屏幕内容和会议中说过的话保存一本可搜索的日记；读取这本日记的 AI 是在你的机器上运行还是在云端运行，由你选择。',
          },
        ],
        items: [
          '维护情况：据厂商的[发布源](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases)，Mac 测试版 0.17.28 发布于 2026 年 12 月 22 日，Mac 最新稳定版 0.17.25 发布于 2026 年 10 月 17 日，因此不适用停止维护警告。',
          '费用：据[价格页面](https://www.perfectmemory.ai/pricing)，有免费方案、按年计费的 Pro（每月 $15），以及面向自带 AI 用户的一次性买断 Pro Offline（$79）。',
          '平台：Windows 10 和 11，以及 Apple Silicon 上的 macOS 14 或更高版本。',
          '厂商：Perfect Memory LLC，未公开源代码；其[使用条款](https://www.perfectmemory.ai/terms)授予“仅限个人、非商业使用”的许可。',
          '集成：面向 Claude、ChatGPT 等助手的可选 MCP 连接，含六个工具，默认关闭。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于厂商网站、使用条款、隐私政策、支持页面、博客、Microsoft Store 页面和发布源，均读取于 2026 年 12 月 22 日。PromptQuorum 没有安装或测量该应用，因此录制质量、搜索准确度和本地模型的效果均未评估。',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'Perfect Memory AI 是什么？',
        content: [
          '**Perfect Memory AI 在 Windows 电脑或 Mac 上记录你的屏幕和会议，读取屏幕上的文字，并让你搜索和查询这份历史记录。** 厂商 Perfect Memory LLC 称它可以用来询问“你看过、说过或听到的一切”。它提供免费方案、按年计费的 Pro 方案和一次性买断的 Pro Offline 方案。',
          '下载页将 Mac 版标注为新版本。Windows 版有独立下载，并有 Microsoft Store 页面。厂商还在[博客](https://www.perfectmemory.ai/blog)上发布了与 Microsoft Recall、Screenpipe、Rewind、Granola 和 ChatGPT Computer History 的对比文章；这些是厂商自己的看法，此处未作评估。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Perfect Memory AI 在 Windows 和 Mac 上双击即可安装；PromptQuorum 于 2026 年 12 月 22 日未找到 Linux 或网页版的列出。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': 'Windows', '获取方式': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) 或 [MSI 安装包](https://www.perfectmemory.ai/download/windows)；Windows 10 和 11' },
          { '选项': 'macOS', '获取方式': '[DMG 下载](https://www.perfectmemory.ai/download)；macOS 14+，Apple Silicon（M1 及更新）' },
          { '选项': '免费方案', '获取方式': '$0；每月 10 次 AI 协助、30 次 AI 会议' },
          { '选项': 'Pro', '获取方式': '每月 $15，按年计费' },
          { '选项': 'Pro Offline', '获取方式': '$79 一次性；需自带 AI' },
          { '选项': '学生', '获取方式': '五折优惠：联系厂商' },
          { '选项': '官方网站', '获取方式': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { '选项': '隐私政策', '获取方式': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { '选项': '使用条款', '获取方式': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { '选项': '源代码', '获取方式': '未公开' },
        ],
        note: '读取于 2026 年 12 月 22 日的版本：厂商[发布源](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28)上，Mac 稳定版为 0.17.25（2026 年 10 月 17 日发布），Mac 测试版为 0.17.28（2026 年 12 月 22 日发布的预发布版）。Windows 方面，[Microsoft Store 页面](https://apps.microsoft.com/detail/xp9m33wlfs472f)显示软件包于 2026 年 12 月 9 日更新，10 条评分的平均分为 3.9，列出的语言只有英语；MSI 链接现在指向名为 4.5.135 的文件夹（2026 年 10 月 30 日为 4.0.187），但网站没有说明这是否就是应用版本号。价格为厂商给出的美元金额，未作换算；厂商的一篇博客文章写明 Pro 按年计费为每月 $15、按月计费为 $19；价格页面只列出按年计费的 $15。发布说明和博客提到了 iPhone 应用，但 PromptQuorum 于 2026 年 12 月 22 日未找到 App Store 页面。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**这些步骤依据厂商的安装指南，PromptQuorum 未实际执行。**',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '在 Windows 上运行安装程序；在 Mac 上打开磁盘映像，把 Perfect Memory 拖到“应用程序”。',
          },
          {
            title: '授予权限',
            whyItMatters: '在 Mac 上先允许屏幕录制，因为没有它就不会捕获任何内容，然后允许麦克风以转写会议。',
          },
          {
            title: '选择 AI',
            whyItMatters: '使用内置助手；如果希望回答留在你的电脑上，就连接 Ollama、LM Studio 或 Jan。厂商 [2026 年 12 月 8 日的博客文章](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history)建议使用至少 80 亿参数的模型，并称即使使用本地模型，助手也需要已登录的账户。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自厂商网站或博客（读取于 2026 年 12 月 22 日），均未经过独立测试。**',
        ],
        items: [
          '**屏幕历史搜索。** 屏幕上的文字会被读取并建立索引，你可以按关键词或语义搜索，并按应用、网站和日期筛选。',
          '**会议转写。** 应用能识别 Zoom、Google Meet、Teams、Slack、Webex 和 WhatsApp 中的会议（Mac 上还有 FaceTime），转写你说的和听到的内容，无需机器人加入通话。据 [2026 年 12 月 11 日的博客文章](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot)，Windows 上用 Whisper、Mac 上用 Parakeet 转写，转写稿会区分你和其他人但不标注他人姓名，音频在转写后删除。',
          '**AI 助手。** 可询问你看到、说过或听到的内容；付费方案还提供站会更新、一对一面谈议程建议、每日简报和研究摘要。价格页面把 Pro 描述为“unlimited everything with GPT-5.6”。',
          '**MCP 工具。** 已连接的助手可以调用 search_history、get_moment、get_timeline、search_meetings、get_meeting 和 get_transcript 六个工具来读取你的历史记录。[MCP 页面](https://www.perfectmemory.ai/mcp)列出 Claude Desktop、Claude Code、ChatGPT 和 Codex CLI，并称任何 MCP 客户端都可使用。',
        ],
        note: '免费方案包含不限次数的搜索、录制、转写和 MCP 调用；限额只针对 AI 协助和 AI 会议。据 2026 年 12 月 8 日的博客文章，本地模型与其他模型一样计入这些限额。',
      },
      privacy: {
        id: 'privacy',
        title: '本地还是云端：数据流向与隐私',
        content: [
          '**据厂商称，截图、从中读取的文字和会议转写都在你自己的电脑上生成并保存，且不会上传录制内容。** 日期为 2026 年 6 月 30 日的[隐私政策](https://www.perfectmemory.ai/privacy)说明，默认情况下不会有截图、视频或音频离开设备。使用情况分析和崩溃报告可以关闭；政策列出 Vercel、AppCenter、Sentry、Fathom 和 Segment 为分析合作方，并称数据存储在美国。',
          '**AI 回答是混合的部分。** 如果通过 Ollama、LM Studio 或 Jan 把助手指向你电脑上的模型，厂商称问题会在本地得到回答。使用内置 AI 时，你的问题和它所需的那部分历史记录会经厂商服务器发送给 AI 提供商，政策指明为 OpenAI（厂商的 Private by design 页面称其不会收到你的账户信息）；这一处理发生在何处并未说明。据厂商博客，AI 请求的次数（按类型和提供商统计，不含内容）也会发送到其服务器。',
          '与 Claude 和 ChatGPT 的连接在你开启之前是关闭的。助手发出请求时，云端中继会把请求转给你的电脑并把结果送回，两者都不保存；内容随后按该助手提供商自己的条款到达其手中。你可以选择它能读取屏幕历史、会议，还是两者。据博客，iPhone 应用通过同一中继访问你的历史记录。',
          '据厂商所述，在 Mac 上，每张截图都用 AES-256 加密，密钥保存在钥匙串中；在 Windows 上，包含识别文字的数据库会自动加密，截图可在设置中加密。搜索索引不由应用加密，因此依赖 FileVault 或 BitLocker。在隐私或无痕浏览窗口中录制会暂停，可以排除密码管理器等应用，也可以删除最近 15 分钟或全部内容。',
          '2026 年 6 月 30 日生效的[使用条款](https://www.perfectmemory.ai/terms)把 Perfect Memory LLC 的地址写在俄勒冈州希尔斯伯勒，适用科罗拉多州法律，要求用户年满 18 岁，并规定具有约束力的仲裁。关于同意，厂商的[合规页面](https://www.perfectmemory.ai/support/meetings/legal-compliance)称通话中的其他人不会被告知正在转写，建议说一句“我用一个替我记笔记的工具”，并声明这不是法律意见。该页面还称，美国约有十几个州要求先取得所有人的同意。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是厂商的声明，不是审计结果，也没有公开源代码。PromptQuorum 没有检查该应用的网络流量。录制屏幕和会议可能捕获他人的信息，请核对适用于你情形的同意规则；这不是法律意见。',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: '磁盘、CPU 与语言数据',
        content: [
          '**以下每个数字都是厂商在支持页面或博客上的自述（读取于 2026 年 12 月 22 日），PromptQuorum 没有测量其中任何一项。**',
        ],
        items: [
          '**磁盘。** [存储页面](https://www.perfectmemory.ai/support/storage-resources/storage-requirements)称典型使用每月约 9 GB，4K 显示器约为其三倍。',
          '**CPU。** 据 [CPU 页面](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization)，文字识别约占用 7% 的 CPU，应用最多只使用一个核心。',
          '**电池。** 使用电池供电时，已录制数据的处理会暂停；截图仍会继续并加密，但在处理恢复之前无法搜索。',
          '**截图频率。** [支持页面](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken)称平均每 7 秒截图一次，范围从 0.6 秒到 1 小时；2026 年 12 月 8 日的博客文章则称每 15 秒一次，并在切换应用时截图。PromptQuorum 无法使两者一致。',
          '**历史保留时间。** 据会议笔记文章，转写稿默认保留 3 个月，也可以选择更长。',
          '**语言。** 对于 Mac 引擎 Parakeet，文章列出 25 种欧洲语言，包括英语、德语、法语、西班牙语、波兰语和乌克兰语；对于 Windows 上的 Whisper，只说“使用最广泛的语言”而没有列表。Microsoft Store 页面只列出英语，PromptQuorum 读到的资料中未提及中文转写支持。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**容易忘记自己看过什么的人**，想用一个搜索框查遍整个屏幕历史。',
          '**会议很多的人**，想要不带机器人入会的转写。',
          '**Ollama、LM Studio 或 Jan 用户**，想让本地模型回答关于自己历史记录的问题。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**本地模型的效果。** PromptQuorum 没有让任何本地模型与该应用搭配运行，因此回答质量、速度和所需硬件均不明；网站除操作系统外没有给出系统要求。',
          '**安全与审计。** 既没有公开源代码，也没有独立审计。PromptQuorum 没有读到关于公司注册所在国的表述，也没有说明 OpenAI 的处理发生在哪里。',
          '**Windows 版本。** 2026 年 12 月 22 日，MSI 链接指向名为 4.5.135 的文件夹，网站没有说明这是否就是应用版本号。Mac 版的版本号仍是早期的 0.x，且近期有预发布构建。',
          '**Pro Offline 的范围。** 页面列出终身更新和新功能，但旁边还有一份没有标题的功能列表，PromptQuorum 无法判断这些额外功能是否包含在内。',
          '**录制质量与开销。** 文字识别准确度、会议转写质量，以及上文的磁盘、CPU 和电池数据均未测试。',
          '**独立报道。** PromptQuorum 于 2026 年 12 月 22 日没有找到经过实际使用的独立评测。用英语、韩语、日语和德语搜索，得到的是 ToolMage、INITE Atlas、EliteAI.tools 和 Product Hunt 上的目录条目，内容重复厂商的说法；另有几家目录网站拒绝自动访问，因此没有读取。',
          '**iPhone 应用。** 发布说明和博客提到 iPhone 应用，但 PromptQuorum 于 2026 年 12 月 22 日未找到 App Store 页面。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格／许可', '主要区别'],
        rows: [
          { '应用': '[Screenpipe](/zh/power-local-llm/screenpipe-review)', '平台': 'macOS、Windows、Linux', '价格／许可': '单设备免费／源码可见', '主要区别': '在本地记录屏幕和音频；AI 智能体通过 REST API 和 MCP 搜索' },
          { '应用': '[Dayflow](/zh/power-local-llm/dayflow-review)', '平台': 'macOS', '价格／许可': '免费方案，Pro 每月 $20／MIT', '主要区别': '把截图整理成工作日时间线；可用 Ollama、LM Studio 或自己的 API 密钥分析' },
          { '应用': '[Anarlog](/zh/power-local-llm/anarlog-review)', '平台': 'macOS、Windows、Linux', '价格／许可': '免费方案／MIT', '主要区别': '无需机器人、在设备上录音的开源会议笔记应用；可选本地或云端 AI' },
          { '应用': '[Meetily](/zh/power-local-llm/meetily-review)', '平台': 'Windows、macOS', '价格／许可': '免费社区版／MIT', '主要区别': '自托管的会议记录工具；本地转写，通过 Ollama 生成摘要' },
        ],
        note: '各行来自所链接的 PromptQuorum 评测；请在各应用自己的页面上确认当前价格、许可和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '可以在不向 OpenAI 发送数据的情况下使用吗？',
            a: '据厂商所述可以：让助手指向在你自己的电脑上运行的模型。这需要能运行该模型的硬件，PromptQuorum 没有测试其效果。',
          },
          {
            q: '79 美元的 Pro Offline 买到什么？',
            a: '价格页面将其描述为需要自带 AI 的一次性付款，并列出终身更新和新功能。页面上另有一份没有标题的功能列表，PromptQuorum 无法判断这些额外功能是否包含在内。',
          },
          {
            q: '可以删除已录制的内容吗？',
            a: '厂商表示，可以几次点击删除最近 15 分钟或全部内容，也可以把应用排除在录制之外。删除时是否同时清除搜索索引并未说明。',
          },
          {
            q: '占用多少磁盘空间？',
            a: '厂商的存储页面（读取于 2026 年 12 月 22 日）称典型使用每月约 9 GB，4K 显示器约为其三倍。PromptQuorum 没有测量。',
          },
          {
            q: '会议中的其他人会知道正在转写吗？',
            a: '据厂商的合规页面，没有人会被告知：应用不会添加访客，也没有录制提示。页面建议在通话开始时说明，并声明这不是法律意见；各地的同意规则不同。',
          },
          {
            q: '会议转写支持中文吗？',
            a: '据厂商 2026 年 12 月 11 日的博客文章，Mac 引擎支持 25 种欧洲语言，包括英语、德语、法语、西班牙语、波兰语和乌克兰语，Windows 上的 Whisper 只说“使用最广泛的语言”而没有列表。Microsoft Store 页面只列出英语，PromptQuorum 读到的资料中没有提到中文。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Perfect Memory AI 是一款在 Windows 和 Mac 上持续更新、能让屏幕与会议变成可搜索记录的应用，有免费方案可试用，也有通过 Ollama、LM Studio 或 Jan 接入本地 AI 的文档化路径。另一方面，据隐私政策，默认的 AI 路径会经厂商服务器到达 OpenAI，代码闭源，使用条款授予的是个人、非商业许可，没有给出 Windows 应用版本号，PromptQuorum 没有找到经过实际使用的独立评测，关于隐私、准确度或资源占用的说法在这里都无法核实。它适合愿意连接自己的本地模型并先试用免费方案的人；处理机密材料的人在开始录制前，应先阅读隐私政策和加密说明。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Perfect Memory AI 官网](https://www.perfectmemory.ai)、[MCP 页面](https://www.perfectmemory.ai/mcp)和[博客](https://www.perfectmemory.ai/blog) — 功能与对比文章，读取于 2026 年 12 月 22 日。',
          '[价格](https://www.perfectmemory.ai/pricing)和 [Pro Offline 价格](https://www.perfectmemory.ai/pricing/pro-offline) — 方案与一次性付款，读取于 2026 年 12 月 22 日。',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — 本地 AI、加密和录制控制，读取于 2026 年 12 月 22 日。',
          '[隐私政策](https://www.perfectmemory.ai/privacy)（日期为 2026 年 6 月 30 日）和[使用条款](https://www.perfectmemory.ai/terms)（2026 年 6 月 30 日生效） — 数据收集、第三方、许可和适用法律，读取于 2026 年 12 月 22 日。',
          '关于[存储](https://www.perfectmemory.ai/support/storage-resources/storage-requirements)、[CPU 使用](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization)、[截图频率](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken)和[合规](https://www.perfectmemory.ai/support/meetings/legal-compliance)的支持页面 — 资源数据与同意说明，读取于 2026 年 12 月 22 日。',
          '厂商博客文章 [2026 年 12 月 8 日](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history)（本地模型）和 [2026 年 12 月 11 日](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot)（会议笔记） — 读取于 2026 年 12 月 22 日。',
          '[下载页](https://www.perfectmemory.ai/download)和[安装指南](https://www.perfectmemory.ai/support/getting-started/how-to-install) — 平台与要求，读取于 2026 年 12 月 22 日。',
          '[Mac 发布源](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — 0.17.25 和 0.17.28 版本及发布日期，读取于 2026 年 12 月 22 日；[Microsoft Store 页面](https://apps.microsoft.com/detail/xp9m33wlfs472f) — 软件包更新、评分和语言，读取于 2026 年 12 月 22 日。',
          '第三方目录条目（均未经实际使用）：[ToolMage](https://www.toolmage.com/en/tool/perfect-memory-ai/)、[INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai) 和 [EliteAI.tools](https://eliteai.tools/tool/perfect-memory)，读取于 2026 年 12 月 22 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Screenpipe 点评](/zh/power-local-llm/screenpipe-review) — 带有面向 AI 智能体的 MCP 服务器的屏幕与音频记忆应用。',
          '[Anarlog 点评](/zh/power-local-llm/anarlog-review) — 可选本地或云端 AI 的开源会议笔记应用。',
          '[Meetily 点评](/zh/power-local-llm/meetily-review) — 支持本地摘要的自托管会议记录工具。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 转写工具的分类对比。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
          '[Dayflow 评测](/zh/power-local-llm/dayflow-review) — 一款提供免费版的 Mac 应用，把截屏整理成工作日时间线，分析可使用 Ollama、LM Studio 或你自己的 API 密钥。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/perfect-memory-review-hero-ko.webp',
    title: 'Perfect Memory AI 리뷰: 검색 가능한 화면·회의 기억 앱',
    seoTitle: 'Perfect Memory AI 리뷰: 화면·회의 검색',
    intro:
      'Perfect Memory AI는 [Perfect Memory LLC](https://www.perfectmemory.ai)가 만든 Windows·Mac 앱으로, 개발사에 따르면 화면에 나타나는 내용을 기록하고 회의를 내 컴퓨터에서 받아 적어 나중에 검색하고 질문할 수 있게 합니다. AI 답변은 Ollama, LM Studio 또는 Jan을 연결할 때만 로컬에서 처리되며, 그렇지 않으면 개발사 서버를 거칩니다. 이 리뷰는 개발사의 웹사이트, 이용약관, 개인정보처리방침, 지원 페이지, 블로그, Microsoft Store 페이지, 릴리스 피드를 2026년 12월 22일에 읽은 내용에 근거하며, PromptQuorum은 앱을 직접 사용해 보지 않았습니다.',
    metaDescription:
      'Perfect Memory AI 리뷰: 개발사에 따르면 화면과 회의를 로컬로 기록하는 Windows·Mac 앱입니다. AI는 Ollama, LM Studio, Jan을 쓸 때만 로컬로 처리됩니다.',
    twitterDescription:
      'Perfect Memory AI 리뷰: Windows·Mac에서 화면과 회의를 검색하는 기억 앱입니다. 개발사에 따르면 기록은 로컬이며, AI는 Ollama, LM Studio, Jan을 쓸 때만 로컬입니다.',
    audience:
      '화면과 회의를 검색 가능한 기록으로 남기고 싶으며, 어떤 부분이 로컬에서 실행되고 어떤 부분이 클라우드로 가는지, 출처가 무엇을 확인하지 않았는지 알고 싶은 분들을 위한 글입니다.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Perfect Memory AI 리뷰',
    targetKeywords: [
      'perfect memory ai 리뷰',
      'perfectmemory.ai',
      '로컬 화면 녹화 검색',
      'ai 회의 전사 windows mac',
      'rewind 대안 windows',
      'ollama 화면 기억 앱',
      'mcp 화면 기록 claude',
    ],
    current_models_mentioned: ['ChatGPT', 'GPT-5.6', 'Ollama', 'LM Studio', 'Jan'],
    current_hardware_mentioned: ['Windows 10', 'Windows 11', 'macOS 14', 'Apple silicon'],
    leadAnswerBlock:
      '**Perfect Memory AI는 개발사에 따르면 화면과 회의를 내 컴퓨터에서 기록해 검색할 수 있게 하는 Windows·Mac 앱이며, 가장 최근 빌드인 Mac 베타는 2026년 12월 22일에 나왔습니다.** AI 답변은 클라우드에서 실행될 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Perfect Memory AI는 로컬 LLM 앱인가요?',
        answer:
          '설정에 따라 다릅니다. 개발사에 따르면 녹화, 텍스트 인식, 음성 인식은 내 컴퓨터에서 실행되지만, 내장 AI는 질문을 개발사 서버를 거쳐 AI 제공업체로 보냅니다. 어시스턴트를 Ollama, LM Studio 또는 Jan의 모델로 연결하면 답변이 로컬에 머뭅니다.',
        bullets: [
          '화면 기록은 텍스트로 읽혀 키워드나 의미로 검색할 수 있습니다.',
          'Zoom, Google Meet, Teams, Slack, Webex, WhatsApp 회의를 전사합니다.',
          '보고, 말하고, 들은 내용에 대한 질문에 어시스턴트가 답합니다.',
          '선택형 MCP 연결로 Claude, ChatGPT 등 MCP 클라이언트가 기록을 조회할 수 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Perfect Memory AI란?', anchor: 'what-is-perfect-memory' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '로컬과 클라우드: 데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '디스크·CPU·언어 수치', anchor: 'resources' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Perfect Memory AI는 컴퓨터에서 화면과 회의를 기록하고 AI 어시스턴트가 그에 대한 질문에 답하는, 소스가 공개되지 않은 Windows·Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '화면에서 본 것과 회의에서 말한 것을 검색 가능한 일기처럼 남깁니다. 그 일기를 읽는 AI를 내 기기에서 돌릴지 클라우드에서 돌릴지는 사용자가 고릅니다.',
          },
        ],
        items: [
          '유지 관리: 개발사의 [릴리스 피드](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases)에 따르면 Mac 베타 0.17.28은 2026년 12월 22일에, Mac 최신 안정 빌드 0.17.25는 2026년 10월 17일에 나왔습니다. 방치된 프로젝트 경고는 해당하지 않습니다.',
          '비용: [요금 페이지](https://www.perfectmemory.ai/pricing)에 따르면 무료 플랜, 연 결제 시 월 $15인 Pro, 자체 AI를 쓰는 사용자를 위한 일회성 $79 Pro Offline이 있습니다.',
          '플랫폼: Windows 10·11, 그리고 Apple Silicon의 macOS 14 이상입니다.',
          '개발사: Perfect Memory LLC, 소스 코드는 공개되지 않았으며 [이용약관](https://www.perfectmemory.ai/terms)은 “개인적이고 비상업적인 사용에 한해” 라이선스를 부여합니다.',
          '연동: Claude, ChatGPT 등 어시스턴트용 도구 6개를 갖춘 선택형 MCP 연결이며 기본값은 꺼짐입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 개발사의 웹사이트, 이용약관, 개인정보처리방침, 지원 페이지, 블로그, Microsoft Store 페이지, 릴리스 피드를 2026년 12월 22일에 읽은 내용에 근거합니다. PromptQuorum은 앱을 설치하거나 측정하지 않았으므로 녹화 품질, 검색 정확도, 로컬 모델 결과는 평가하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-perfect-memory',
        title: 'Perfect Memory AI란?',
        content: [
          '**Perfect Memory AI는 Windows PC 또는 Mac에서 화면과 회의를 기록하고, 화면의 텍스트를 읽어 그 기록을 검색하고 질문할 수 있게 해 줍니다.** 제작사인 Perfect Memory LLC는 “보고, 말하고, 들은 모든 것”에 대해 물어볼 수 있는 도구라고 소개합니다. 무료 요금제, 연간 Pro 요금제, 1회 결제 Pro Offline 요금제로 제공됩니다.',
          '다운로드 페이지에서 Mac 앱은 새 항목으로 표시됩니다. Windows 앱은 별도 다운로드와 Microsoft Store 페이지가 있습니다. 개발사는 [블로그](https://www.perfectmemory.ai/blog)에 Microsoft Recall, Screenpipe, Rewind, Granola, ChatGPT Computer History와의 비교 글도 올리는데, 이는 개발사 자신의 견해이며 여기서는 평가하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Perfect Memory AI는 Windows와 Mac에서 더블클릭으로 설치합니다. PromptQuorum은 2026년 12월 22일에 Linux나 웹 버전이 명시된 것을 찾지 못했습니다.**',
        ],
        columns: ['항목', '받는 방법'],
        rows: [
          { '항목': 'Windows', '받는 방법': '[Microsoft Store](https://apps.microsoft.com/detail/xp9m33wlfs472f) 또는 [MSI 설치 파일](https://www.perfectmemory.ai/download/windows); Windows 10과 11' },
          { '항목': 'macOS', '받는 방법': '[DMG 다운로드](https://www.perfectmemory.ai/download); macOS 14+, Apple Silicon(M1 이상)' },
          { '항목': '무료 플랜', '받는 방법': '$0; AI 도움 월 10회, AI 회의 월 30회' },
          { '항목': 'Pro', '받는 방법': '월 $15, 연 결제' },
          { '항목': 'Pro Offline', '받는 방법': '$79 일회성; 자체 AI 사용' },
          { '항목': '학생', '받는 방법': '50% 할인: 개발사에 문의' },
          { '항목': '공식 웹사이트', '받는 방법': '[perfectmemory.ai](https://www.perfectmemory.ai)' },
          { '항목': '개인정보처리방침', '받는 방법': '[perfectmemory.ai/privacy](https://www.perfectmemory.ai/privacy)' },
          { '항목': '이용약관', '받는 방법': '[perfectmemory.ai/terms](https://www.perfectmemory.ai/terms)' },
          { '항목': '소스 코드', '받는 방법': '공개되지 않음' },
        ],
        note: '2026년 12월 22일에 읽은 버전: 개발사 [릴리스 피드](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28)에서 Mac 안정 버전은 0.17.25(2026년 10월 17일 게시), Mac 베타는 0.17.28(2026년 12월 22일 게시된 프리릴리스)입니다. Windows는 [Microsoft Store 페이지](https://apps.microsoft.com/detail/xp9m33wlfs472f)에 패키지 업데이트 2026년 12월 9일, 평가 10건에 평점 3.9, 표시된 언어는 영어뿐입니다. MSI 링크는 이제 4.5.135라는 폴더를 제공하지만(2026년 10월 30일에는 4.0.187) 이것이 앱 버전인지는 사이트에 나와 있지 않습니다. 가격은 개발사가 제시한 미국 달러 금액이며 환산하지 않았습니다. 개발사 블로그 글은 Pro를 연 결제 시 월 $15, 월 결제 시 $19로 적고 있으나 요금 페이지에는 연 결제 월 $15만 나와 있습니다. 릴리스 노트와 블로그에는 iPhone 앱이 언급되지만 PromptQuorum은 2026년 12월 22일에 App Store 페이지를 찾지 못했습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**이 단계는 제작사의 설치 가이드를 따른 것이며, PromptQuorum이 직접 실행해 보지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: 'Windows에서는 설치 프로그램을 실행하고, Mac에서는 디스크 이미지를 열어 Perfect Memory를 응용 프로그램 폴더로 끌어다 놓습니다.',
          },
          {
            title: '권한 허용',
            whyItMatters: 'Mac에서는 화면 녹화를 먼저 허용해야 하며, 허용하지 않으면 아무것도 캡처되지 않습니다. 그다음 회의 전사를 위해 마이크를 허용합니다.',
          },
          {
            title: '사용할 AI 선택',
            whyItMatters: '내장 어시스턴트를 쓰거나, 답변을 내 컴퓨터에 두려면 Ollama, LM Studio 또는 Jan을 연결합니다. 개발사의 [2026년 12월 8일 블로그 글](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history)은 80억 파라미터 이상의 모델을 권하며, 로컬 모델을 써도 어시스턴트에는 로그인한 계정이 필요하다고 설명합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 2026년 12월 22일에 읽은 개발사의 웹사이트나 블로그에서 가져온 것이며, 독립적으로 테스트하지 않았습니다.**',
        ],
        items: [
          '**화면 기록 검색.** 화면의 텍스트를 읽어 색인하므로 키워드나 의미로 검색하고 앱, 웹사이트, 날짜로 걸러낼 수 있습니다.',
          '**회의 전사.** Zoom, Google Meet, Teams, Slack, Webex, WhatsApp 회의와 Mac에서는 FaceTime까지 인식해, 봇이 통화에 참여하지 않고도 내가 말한 내용과 들은 내용을 전사합니다. [2026년 12월 11일 블로그 글](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot)에 따르면 전사에는 Windows에서 Whisper, Mac에서 Parakeet를 쓰고, 전사본은 나와 다른 참가자를 구분하지만 이름을 붙이지는 않으며, 오디오는 전사 후 삭제됩니다.',
          '**AI 어시스턴트.** 보고, 말하고, 들은 내용에 대해 질문할 수 있습니다. 유료 플랜에는 스탠드업 업데이트, 1:1 면담 안건 제안, 일일 브리프, 리서치 요약이 추가됩니다. 요금 페이지는 Pro를 “unlimited everything with GPT-5.6”으로 설명합니다.',
          '**MCP 도구.** 연결된 어시스턴트는 search_history, get_moment, get_timeline, search_meetings, get_meeting, get_transcript 6개 도구로 기록을 읽을 수 있습니다. [MCP 페이지](https://www.perfectmemory.ai/mcp)에는 Claude Desktop, Claude Code, ChatGPT, Codex CLI가 나와 있고 모든 MCP 클라이언트가 작동한다고 적혀 있습니다.',
        ],
        note: '무료 플랜에는 무제한 검색, 녹화, 전사, MCP 호출이 포함되며 한도는 AI 도움과 AI 회의에 적용됩니다. 2026년 12월 8일 블로그 글에 따르면 로컬 모델도 다른 모델과 똑같이 이 한도에 포함됩니다.',
      },
      privacy: {
        id: 'privacy',
        title: '로컬과 클라우드: 데이터 흐름과 개인정보',
        content: [
          '**개발사에 따르면 스크린샷, 거기서 읽은 글자, 회의 전사본은 내 컴퓨터에서 만들어져 저장되며 녹화본은 업로드되지 않습니다.** 2026년 6월 30일자 [개인정보처리방침](https://www.perfectmemory.ai/privacy)은 기본적으로 스크린샷, 영상, 오디오가 기기를 떠나지 않는다고 말합니다. 사용 분석과 충돌 보고서는 끌 수 있으며, 방침은 분석 파트너로 Vercel, AppCenter, Sentry, Fathom, Segment를 들고 데이터가 미국에 저장된다고 밝힙니다.',
          '**AI 답변은 하이브리드 부분입니다.** Ollama, LM Studio, Jan으로 어시스턴트를 내 컴퓨터의 모델에 연결하면 질문이 그곳에서 답해진다고 개발사는 말합니다. 내장 AI를 쓰면 질문과 필요한 기록 일부가 개발사 서버를 거쳐 AI 제공업체로 가며, 방침은 이를 OpenAI로 지목합니다(개발사의 Private by design 페이지에 따르면 계정 정보는 포함되지 않습니다). 그 처리가 어디서 이뤄지는지는 나와 있지 않습니다. 개발사 블로그에 따르면 AI 요청 횟수(종류와 제공업체별이며 내용은 아님)도 개발사 서버로 전송됩니다.',
          'Claude와 ChatGPT 연결은 켜기 전까지 꺼져 있습니다. 어시스턴트가 요청하면 클라우드 릴레이가 요청을 내 컴퓨터에 전달하고 결과를 돌려보내며 둘 다 저장하지 않습니다. 그 내용은 이후 해당 어시스턴트 제공업체의 약관에 따라 그쪽에 닿습니다. 화면 기록, 회의, 또는 둘 다 읽게 할지는 직접 고릅니다. 블로그에 따르면 iPhone 앱도 같은 릴레이를 통해 기록에 접근합니다.',
          '제작사에 따르면 Mac에서는 모든 스크린샷이 AES-256으로 암호화되고 키는 키체인에 보관됩니다. Windows에서는 인식된 텍스트를 포함한 데이터베이스가 자동으로 암호화되며 스크린샷은 설정에서 암호화할 수 있습니다. 검색 색인은 앱이 암호화하지 않으므로 FileVault나 BitLocker에 의존합니다. 비공개·시크릿 브라우저 창에서는 녹화가 일시 중지되고, 비밀번호 관리자 같은 앱은 제외할 수 있으며, 최근 15분 또는 전체를 삭제할 수 있습니다.',
          '2026년 6월 30일 시행된 [이용약관](https://www.perfectmemory.ai/terms)은 Perfect Memory LLC를 오리건주 힐스버러 주소로 밝히고, 콜로라도주 법을 준거법으로 하며, 18세 이상 사용을 요구하고 구속력 있는 중재를 규정합니다. 동의에 관해 개발사의 [법적 준수 페이지](https://www.perfectmemory.ai/support/meetings/legal-compliance)는 통화 참가자에게 전사 사실이 알려지지 않는다고 말하고, “나를 위해 메모하는 도구를 사용합니다”라고 알릴 것을 권하며 법률 자문이 아니라고 밝힙니다. 이 페이지는 미국의 약 12개 주가 먼저 모두의 동의를 요구한다고 덧붙입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 표명이지 감사 결과가 아니며 소스 코드도 공개되어 있지 않습니다. PromptQuorum은 앱의 네트워크 트래픽을 검사하지 않았습니다. 화면과 회의를 녹화하면 다른 사람의 정보가 담길 수 있으므로 본인 상황에 맞는 동의 규정을 확인하십시오. 이는 법률 자문이 아닙니다.',
          },
        ],
      },
      resources: {
        id: 'resources',
        title: '디스크·CPU·언어 수치',
        content: [
          '**아래 수치는 모두 2026년 12월 22일에 읽은 개발사의 지원 페이지나 블로그의 설명이며, PromptQuorum은 어느 것도 측정하지 않았습니다.**',
        ],
        items: [
          '**디스크.** [저장 공간 페이지](https://www.perfectmemory.ai/support/storage-resources/storage-requirements)는 일반적인 사용에서 월 약 9GB이며 4K 디스플레이는 약 3배가 든다고 밝힙니다.',
          '**CPU.** [CPU 페이지](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization)에 따르면 텍스트 인식은 CPU의 약 7%를 쓰고 앱은 한 코어 넘게 쓰지 않습니다.',
          '**배터리.** 배터리로 전환되면 기록 데이터 처리가 일시 중지됩니다. 스크린샷은 계속 찍히고 암호화되지만 처리가 재개되기 전까지는 검색할 수 없습니다.',
          '**스크린샷 간격.** [지원 페이지](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken)는 스크린샷이 평균 7초마다 찍히며 범위는 0.6초에서 1시간이라고 밝히고, 2026년 12월 8일 블로그 글은 15초마다와 앱을 전환할 때라고 적습니다. PromptQuorum은 두 설명을 맞춰 볼 수 없었습니다.',
          '**기록 보관 기간.** 회의 노트 글에 따르면 전사본은 기본 3개월 보관되며 더 길게 선택할 수 있습니다.',
          '**언어.** 글은 Mac 엔진 Parakeet에 대해 영어, 독일어, 프랑스어, 스페인어, 폴란드어, 우크라이나어를 포함한 유럽 25개 언어를 들고, Windows의 Whisper는 “가장 널리 쓰이는 언어”라고만 하며 목록은 없습니다. Microsoft Store 페이지에는 언어가 영어뿐이며, PromptQuorum이 읽은 자료에는 한국어 전사 지원에 관한 언급이 없습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**본 내용을 놓치기 쉬운 분**으로, 화면 기록 전체를 하나의 검색창으로 찾고 싶은 경우.',
          '**회의가 많은 분**으로, 통화에 봇 없이 전사본을 원하는 경우.',
          '**Ollama, LM Studio, Jan 사용자**로, 로컬 모델이 자신의 기록에 대한 질문에 답하게 하고 싶은 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**로컬 모델 결과.** PromptQuorum은 로컬 모델을 이 앱과 함께 실행해 보지 않았으므로 답변 품질, 속도, 필요한 하드웨어는 알 수 없으며, 사이트에는 운영체제 외의 시스템 요구 사항이 없습니다.',
          '**보안과 감사.** 소스 코드도 독립 감사도 공개되지 않았습니다. PromptQuorum은 설립 국가에 관한 기재를 읽지 못했고, OpenAI 처리가 어디서 이뤄지는지도 나와 있지 않습니다.',
          '**Windows 버전.** 2026년 12월 22일에 MSI 링크는 4.5.135라는 폴더를 제공했으나, 이것이 앱 버전인지는 사이트에 나와 있지 않습니다. Mac 앱은 초기 0.x 버전 번호를 쓰고 최근 프리릴리스 빌드가 있습니다.',
          '**Pro Offline의 범위.** 페이지에는 평생 업데이트와 새 기능이 적혀 있지만 그 옆에 제목 없는 기능 목록이 하나 더 있어, PromptQuorum은 그 항목이 포함되는지 알 수 없었습니다.',
          '**녹화 품질과 비용.** 텍스트 인식 정확도, 회의 전사 품질, 위의 디스크·CPU·배터리 수치는 검증하지 않았습니다.',
          '**독립적인 보도.** PromptQuorum은 2026년 12월 22일에 직접 사용해 본 독립 리뷰를 찾지 못했습니다. 영어, 한국어, 일본어, 독일어 검색에서는 ToolMage, INITE Atlas, EliteAI.tools, Product Hunt의 등록 페이지가 나왔고 모두 개발사의 주장을 반복합니다. 다른 여러 디렉터리 사이트는 자동 접근을 거부해 읽지 못했습니다.',
          '**iPhone 앱.** 릴리스 노트와 블로그에 iPhone 앱이 언급되지만 PromptQuorum은 2026년 12월 22일에 App Store 페이지를 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격／라이선스', '주요 차이점'],
        rows: [
          { '앱': '[Screenpipe](/ko/power-local-llm/screenpipe-review)', '플랫폼': 'macOS, Windows, Linux', '가격／라이선스': '기기 1대 무료／소스 공개형', '주요 차이점': '화면과 오디오를 로컬로 기록하고 AI 에이전트가 REST API와 MCP로 검색' },
          { '앱': '[Dayflow](/ko/power-local-llm/dayflow-review)', '플랫폼': 'macOS', '가격／라이선스': '무료 플랜, Pro 월 $20／MIT', '주요 차이점': '스크린샷을 하루 작업 타임라인으로 만듦. 분석은 Ollama, LM Studio 또는 자체 API 키' },
          { '앱': '[Anarlog](/ko/power-local-llm/anarlog-review)', '플랫폼': 'macOS, Windows, Linux', '가격／라이선스': '무료 요금제／MIT', '주요 차이점': '봇 없이 기기에서 녹음하는 오픈소스 회의 노트 앱으로, 로컬 또는 클라우드 AI 선택 가능' },
          { '앱': '[Meetily](/ko/power-local-llm/meetily-review)', '플랫폼': 'Windows, macOS', '가격／라이선스': '무료 Community Edition／MIT', '주요 차이점': '자체 호스팅 회의록 도구로, 전사는 로컬, 요약은 Ollama 사용' },
        ],
        note: '각 행은 링크된 PromptQuorum 리뷰에 근거합니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 등록 페이지에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'OpenAI에 데이터를 보내지 않고 쓸 수 있나요?',
            a: '제작사에 따르면 가능합니다. 어시스턴트가 내 컴퓨터에서 실행되는 모델을 가리키게 합니다. 그 모델을 돌릴 수 있는 하드웨어가 필요하며, PromptQuorum은 그 결과를 테스트하지 않았습니다.',
          },
          {
            q: '$79 Pro Offline으로 무엇을 얻나요?',
            a: '요금 페이지는 자체 AI가 필요한 일회성 결제로 설명하며 평생 업데이트와 새 기능을 적고 있습니다. 페이지의 또 다른 기능 목록에는 제목이 없어, PromptQuorum은 그 항목이 포함되는지 알 수 없었습니다.',
          },
          {
            q: '기록된 내용을 삭제할 수 있나요?',
            a: '제작사에 따르면 몇 번의 클릭으로 최근 15분 또는 전체를 삭제할 수 있고, 앱을 녹화 대상에서 제외할 수 있습니다. 검색 색인도 함께 지워지는지는 나와 있지 않습니다.',
          },
          {
            q: '디스크를 얼마나 쓰나요?',
            a: '2026년 12월 22일에 읽은 개발사의 저장 공간 페이지는 일반적인 사용에서 월 약 9GB, 4K 디스플레이에서는 그 약 3배라고 밝힙니다. PromptQuorum은 측정하지 않았습니다.',
          },
          {
            q: '회의 상대방은 전사 중인 것을 알 수 있나요?',
            a: '개발사의 법적 준수 페이지에 따르면 누구에게도 알려지지 않습니다. 앱은 게스트나 녹화 표시를 추가하지 않습니다. 통화 시작 때 알릴 것을 권하며 법률 자문이 아니라고 밝힙니다. 동의 규정은 지역마다 다릅니다.',
          },
          {
            q: '회의 전사는 한국어를 지원하나요?',
            a: '2026년 12월 11일 개발사 블로그 글에 따르면 Mac 엔진은 영어, 독일어, 프랑스어, 스페인어, 폴란드어, 우크라이나어를 포함한 유럽 25개 언어를 지원하고, Windows의 Whisper는 “가장 널리 쓰이는 언어”라고만 하며 목록은 없습니다. Microsoft Store 페이지에는 영어만 표시되며 PromptQuorum이 읽은 자료에는 한국어 언급이 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Perfect Memory AI는 Windows와 Mac에서 화면과 회의를 검색 가능한 기록으로 남기는, 활발히 업데이트되는 앱입니다. 써 볼 수 있는 무료 플랜이 있고 Ollama, LM Studio, Jan을 통한 로컬 AI 경로도 문서화되어 있습니다. 반면 기본 AI 경로는 개인정보처리방침에 따르면 개발사 서버를 거쳐 OpenAI로 가고, 코드는 비공개이며, 이용약관은 개인적이고 비상업적인 라이선스를 부여하고, Windows 앱 버전은 명시되지 않았으며, PromptQuorum은 직접 사용해 본 독립 리뷰를 찾지 못했고, 개인정보·정확도·자원 사용에 관한 주장은 여기서 확인하지 못했습니다. 자신의 로컬 모델을 연결할 의향이 있고 먼저 무료 플랜을 시험해 볼 사람에게 맞습니다. 기밀 자료를 다루는 사람은 녹화 전에 개인정보처리방침과 암호화 설명을 읽어야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Perfect Memory AI 웹사이트](https://www.perfectmemory.ai), [MCP 페이지](https://www.perfectmemory.ai/mcp), [블로그](https://www.perfectmemory.ai/blog) — 기능과 비교 글, 2026년 12월 22일에 읽은 내용.',
          '[요금](https://www.perfectmemory.ai/pricing)과 [Pro Offline 요금](https://www.perfectmemory.ai/pricing/pro-offline) — 플랜과 일회성 결제, 2026년 12월 22일에 읽은 내용.',
          '[Private by design](https://www.perfectmemory.ai/private-by-design) — 로컬 AI, 암호화, 녹화 제어, 2026년 12월 22일에 읽은 내용.',
          '[개인정보처리방침](https://www.perfectmemory.ai/privacy)(2026년 6월 30일자)과 [이용약관](https://www.perfectmemory.ai/terms)(2026년 6월 30일 시행) — 데이터 수집, 제3자, 라이선스, 준거법, 2026년 12월 22일에 읽은 내용.',
          '[저장 공간](https://www.perfectmemory.ai/support/storage-resources/storage-requirements), [CPU 사용](https://www.perfectmemory.ai/support/storage-resources/cpu-utilization), [스크린샷 빈도](https://www.perfectmemory.ai/support/getting-started/how-often-are-screenshots-taken), [법적 준수](https://www.perfectmemory.ai/support/meetings/legal-compliance) 지원 페이지 — 자원 수치와 동의 관련 안내, 2026년 12월 22일에 읽은 내용.',
          '개발사 블로그 글 [2026년 12월 8일](https://www.perfectmemory.ai/blog/local-ai-model-for-your-screen-history)(로컬 모델)과 [2026년 12월 11일](https://www.perfectmemory.ai/blog/meeting-notes-without-a-bot)(회의 노트) — 2026년 12월 22일에 읽은 내용.',
          '[다운로드 페이지](https://www.perfectmemory.ai/download)와 [설치 안내](https://www.perfectmemory.ai/support/getting-started/how-to-install) — 플랫폼과 요구 사항, 2026년 12월 22일에 읽은 내용.',
          '[Mac 릴리스 피드](https://github.com/DariusKocar/PerfectMemoryMac-releases/releases) — 버전 0.17.25와 0.17.28 및 날짜, 2026년 12월 22일에 읽은 내용. [Microsoft Store 페이지](https://apps.microsoft.com/detail/xp9m33wlfs472f) — 패키지 업데이트, 평점, 언어, 2026년 12월 22일에 읽은 내용.',
          '제3자 등록 페이지(직접 사용 없음): [ToolMage](https://www.toolmage.com/ko/tool/perfect-memory-ai/), [INITE Atlas](https://inite.ai/en/atlas/perfectmemory.ai), [EliteAI.tools](https://eliteai.tools/tool/perfect-memory), 2026년 12월 22일에 읽은 내용.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Screenpipe 리뷰](/ko/power-local-llm/screenpipe-review) — AI 에이전트용 MCP 서버를 갖춘 화면·오디오 기억 앱.',
          '[Anarlog 리뷰](/ko/power-local-llm/anarlog-review) — 로컬 또는 클라우드 AI를 고를 수 있는 오픈소스 회의 노트 앱.',
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 로컬 요약을 지원하는 자체 호스팅 회의록 도구.',
          '[음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 전사 도구의 카테고리 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          '[Dayflow 리뷰](/ko/power-local-llm/dayflow-review) — 스크린샷을 하루 작업 타임라인으로 바꾸는 무료 플랜 제공 Mac 앱. Ollama, LM Studio 또는 자체 API 키로 분석합니다.',
        ],
      },
    },
  },
}
