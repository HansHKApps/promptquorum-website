// DoodleNote Review: Local-First Meeting Notes and Bark Dictation for Mac and Windows
// Slug: doodlenote-review
// Companion to: minutes-review, anarlog-review, meetily-review, amical-review, local-llm-voice-audio-compared
// Sources (read 2026-12-24, no hands-on testing): official website (home, /pricing, /privacy effective 2026-10-29, /terms effective 2026-08-31, /changelog, /help guides),
// GitHub repository Onyx-Dev-Labs/doodle-note (API metadata, README, SECURITY.md, SELF-HOSTING.md, TRADEMARK.md, releases v1.0.2 with asset list, commits).
// The request came from the site owner, not from the maker.
// Last upstream update 2026-12-21 (latest release v1.0.2 published 2026-12-21; last push to main 2026-12-21) => no stale warning.
// Theme: 'Voice, Speech & Multimodal' (as minutes-review, anarlog-review). HQ flag: none (privacy policy, terms, contact and help pages name no country; owner rule: leave unset and report).
// Roundup step 4b: N/A (desktop meeting-notes app, platforms mac/win; the iPhone app is only "in development" per the README, and it is not an LLM chat app).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-en.webp',
    title: 'DoodleNote Review: Local-First Meeting Notes and Bark Dictation for Mac and Windows',
    seoTitle: 'DoodleNote Review: Local-First Meeting Notes and Dictation',
    intro:
      'DoodleNote 1.0.2 is an MIT-licensed desktop app from Onyx Dev Labs that records meetings from your own computer, transcribes them on-device and turns the transcript plus your rough notes into a summary. According to the maker, the local app needs no account and has no meeting limits; notes come from a downloaded local model or from an API key you supply, and the optional Sync service costs $10 per user per month. A dictation feature called Bark types into any Mac app. This review is based on the official website, privacy policy, terms and the GitHub repository with its releases, read on 24 December 2026. PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'DoodleNote: MIT desktop app that transcribes meetings on-device; notes by a local model or your API key. Sync is $10 a month per the maker. Untested.',
    twitterDescription:
      'DoodleNote: MIT-licensed meeting notes app for Mac and Windows with on-device transcription, local or own-key AI notes and Bark dictation. Per the maker; untested.',
    audience:
      'People who join many calls and want notes without a meeting bot, Mac users who want dictation into any app, and readers who prefer an app whose code is public and whose notes can be written by a local model',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DoodleNote review',
    targetKeywords: [
      'DoodleNote review',
      'local meeting notes app',
      'meeting transcription without a bot',
      'on-device meeting notes Mac',
      'open-source meeting notetaker',
      'Bark dictation Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote is an MIT-licensed desktop app that records meetings, transcribes them on-device and writes notes with a local model or your own API key.** Per the maker (read 24 December 2026), the local app needs no account; Sync is optional and costs $10 per user per month. PromptQuorum has not tested it.',
    quickAnswerTop: {
      en: {
        question: 'What is DoodleNote and who is it for?',
        answer:
          'DoodleNote is a meeting notes app developed in the open on GitHub by Onyx Dev Labs. It suits people who want to record calls without a bot in the meeting, keep transcripts on their own computer and have notes written by a local model, as the maker describes it, or by their own API account.',
        bullets: [
          'MIT licensed; macOS (Apple Silicon, macOS 14 or later) is the supported platform and Windows 10 and 11 is a beta with an unsigned installer; an iPhone app is listed as in development.',
          'Capture works from your side of the call, with no bot joining; the maker says audio is transcribed on your computer and recordings are not uploaded by Sync.',
          'Notes can come from a downloaded local model or from an external provider through your own API key; in the second case the transcript content goes to that provider.',
          'Bark, the built-in dictation for Apple Silicon Macs, types spoken text into any app; according to the maker, speech is recognized on the Mac and audio is not kept.',
          'Version 1.0.2 was released on 21 December 2026, the same day as the latest code change on the main branch (last upstream update, no stale warning).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Overview', anchor: 'overview' },
      { label: 'How to Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Features', anchor: 'features' },
      { label: 'Privacy and Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What Could Not Be Verified', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'According to the maker, DoodleNote is a local-first desktop app that records meetings without a bot, transcribes them on your computer and writes notes with a downloaded local model or an API key you supply.',
          },
          {
            type: 'plain-terms',
            text: 'Think of a notebook that listens from your side of a call: you press record, jot a few lines, and the app combines your jottings with an on-device transcript into a summary with decisions and next steps. Where the summary is written is your choice: on your computer with a local model, or by an outside provider with your own key.',
          },
        ],
        items: [
          'Download the installer from the official website: a DMG for Apple Silicon Macs (macOS 14 or later) or a beta installer for Windows 10 and 11.',
          'Capture and transcription run on your computer, according to the maker; the local app needs no DoodleNote account and, per the maker, has no meeting limits.',
          'Choose a notes model in Settings: a downloaded local model, or an external provider with your own API key, in which case the content of your request goes to that provider.',
          'Sync, share links, workspaces and hosted agent access are optional; the maker prices Sync at $10 per user per month and says it uploads meeting content but not recording audio.',
          'PromptQuorum has not tested the app, so transcription accuracy, note quality and the data claims are unverified.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Recording other people can require their consent, depending on where you and they are. The maker\'s terms say you are responsible for obtaining any consent needed to record, transcribe, store or share a conversation. Check the rules that apply to you before you record a call. This is not legal advice.',
          },
          {
            type: 'note',
            text: 'According to the maker\'s privacy policy, a meeting leaves your device only when you turn on an optional cloud feature or point the app at an external AI provider; with an external provider, meeting titles, transcripts, notes, speaker labels and your questions can be sent to it. PromptQuorum did not inspect network traffic, so it cannot confirm these statements beyond what the maker writes.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Overview',
        content: [
          '**DoodleNote is an MIT-licensed meeting notes app that records the microphone and the other side of a call, transcribes on-device and drafts notes, for macOS and a Windows beta.**',
          'Developed in the open at [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note), it is built by Onyx Dev Labs, which the privacy policy names as the operator. The repository was created in July 2026, version 1.0.2 was released on 21 December 2026 and the main branch changed the same day, so the last upstream update is 21 December 2026 and no stale-project warning applies. PromptQuorum found no company address, imprint or governing-law statement on the maker\'s pages, so it cannot say which country the company is based in.',
          'According to the README and website, DoodleNote combines your rough notes with the transcript into a summary with decisions, action items and owners, keeps editable speaker labels and timestamps, and lets you ask questions across your meetings. It adds folders, search, note templates, calendar prompts for Microsoft 365 and Google Calendar, and an opt-in read-only MCP server for compatible AI tools. Bark, a dictation feature for Apple Silicon Macs, is included.',
          'PromptQuorum has not run the app and has not checked transcription accuracy, speaker labels, dictation quality or the quality of notes from any model.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'How to Get It',
        content: [
          '**You download the installer from the official website, which asks for an email address first; the GitHub releases page also lists the macOS DMG and ZIP.**',
          'The v1.0.2 release on GitHub lists a DMG and a ZIP for Apple Silicon Macs. The website offers a macOS download and a Windows beta download. According to the privacy policy, the email address, platform and your marketing-email choice are stored when you request a download. The app updates itself, according to the maker\'s changelog.',
        ],
        columns: ['Platform', 'Package'],
        rows: [
          { 'Platform': 'macOS (Apple Silicon)', 'Package': 'DMG from website or GitHub release' },
          { 'Platform': 'Windows 10 / 11 (x64)', 'Package': 'Installer, beta, unsigned' },
          { 'Platform': 'iPhone / iPad', 'Package': 'In development, no release' },
          { 'Platform': '[Source](https://github.com/Onyx-Dev-Labs/doodle-note)', 'Package': 'MIT; build with pnpm' },
        ],
        note: 'Download from the [official website](https://www.doodlenote.ai); the [GitHub releases page](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest) lists the macOS files. PromptQuorum did not run the installers. According to the install guide, the Windows installer is unsigned, so SmartScreen warns before installation; verify the installer came from the official download page.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        content: [
          '**DoodleNote needs an Apple Silicon Mac with macOS 14 or later, or a 64-bit Windows 10 or 11 PC; the sources read publish no memory or GPU minimum.**',
          'The list comes from the install guide and README. Speech models and local notes models are downloaded in the app, and the models offered depend on your device. PromptQuorum did not measure memory use, speed or disk use.',
        ],
        columns: ['Item', 'Stated figure'],
        rows: [
          { 'Item': 'macOS', 'Stated figure': 'Apple Silicon, macOS 14 or later' },
          { 'Item': 'Windows', 'Stated figure': '64-bit Windows 10 or 11, beta' },
          { 'Item': 'Bark dictation', 'Stated figure': 'macOS, Apple Silicon only' },
          { 'Item': 'Notes model', 'Stated figure': 'Local model download, or own API key' },
          { 'Item': 'Memory and GPU', 'Stated figure': 'Not published' },
        ],
        note: 'The install guide says to keep an internet connection for the installer and the first model downloads, and to check free disk space if setup fails. If local generation is slow, it suggests closing memory-hungry apps and choosing a smaller supported model when one is offered.',
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**DoodleNote is first a recorder and note writer; Bark dictation, Ask and agent access sit around it.** All items below are maker claims from the README, website and help guides.',
        ],
        items: [
          'Capture: records your microphone and the system audio of the other side on Mac and Windows, with no bot in the call and calendar-aware prompts to start and stop.',
          'Transcription: runs on your computer; on Apple Silicon through a Swift engine built on FluidAudio, on Windows through a packaged local speech engine whose model is checked against a pinned checksum, according to the changelog.',
          'Notes: your rough notes and the transcript become a summary with decisions, action items and owners; editable speaker labels and timestamps stay available, with templates, folders and full-text search.',
          'Ask: ask a question about one meeting or across your meetings and get an answer with citations.',
          'Notes model: a downloaded local model, or an external provider through your own API account; the privacy policy names Qwen, Llama and Gemma as local models, Ollama on localhost, and Anthropic, OpenAI, xAI and Google Gemini as providers.',
          'Bark: on Apple Silicon Macs, a shortcut starts dictation that types into the app you are using; it is off until you turn it on, with an optional "only my voice" mode, light or full text cleanup and a personal dictionary.',
          'Agents: an opt-in, read-only local MCP server lets compatible AI tools search your notes and transcripts; a hosted MCP option reads the Sync copy.',
          'Sync and sharing: optional paid Sync for devices, a web library, read-only share links and team workspaces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**According to the maker, capture, transcription and storage run on your computer, and data leaves it only when you enable an optional cloud feature or choose an external AI provider; PromptQuorum did not inspect network traffic and cannot confirm this.**',
          'The privacy policy, effective 29 October 2026, says DoodleNote can record, transcribe, store, search and summarize meetings on your device without an account, and that Sync does not upload meeting audio. It says the maker does not sell personal information or use meeting content for advertising.',
          'If you choose an external AI provider, the policy says meeting titles, transcripts, notes, speaker labels, questions and relevant conversation history can be sent to it, while meeting audio is not sent for note generation; local models and Ollama do not require DoodleNote to receive that content. If you enable Sync, notes, transcripts and attachments are uploaded to the maker\'s hosted service, which the policy says uses providers such as Vercel, Neon and Stripe. Anyone with an enabled public share link can open the shared content until it expires or is revoked.',
          'According to the maker, the code is MIT-licensed and public, so the data flow can be audited, and vulnerabilities are reported through a private GitHub process. The maker\'s terms put responsibility for recording consent on you. PromptQuorum has not audited any of this.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        content: [
          '**DoodleNote fits people who want meeting notes without a bot and are comfortable with a young, quickly changing app.**',
        ],
        items: [
          'People on Apple Silicon Macs who take many calls and want transcripts and summaries kept on their own computer, as the maker describes it.',
          'Mac users who also want dictation into any app, which Bark adds to the same install.',
          'Readers who want to choose between a local notes model and their own API account.',
          'Users who prefer a project whose code and licence are public.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What Could Not Be Verified',
        content: [
          '**DoodleNote is a poor fit in some situations, and several details remain unverified.**',
        ],
        items: [
          'Not a fit: Intel Mac users; the release lists Apple Silicon builds only.',
          'Not a fit: Linux users, since no Linux build is listed.',
          'Not a fit: anyone who needs an iPhone app today; the README lists it as in development.',
          'Not a fit: anyone who needs a code-signed Windows installer; the maker calls the Windows build an unsigned beta.',
          'Unverified: transcription accuracy, speaker labels, dictation quality, speed and the quality of notes from any model. PromptQuorum has not run the app.',
          'Unverified: the maker\'s statements that audio stays on your computer and that Sync uploads no recordings; PromptQuorum did not inspect network traffic.',
          'Unverified: how much memory a given local model needs, and which local models your device is offered.',
          'Unverified: which country the company is based in. The privacy policy and terms name Onyx Dev Labs but no address, and PromptQuorum found no imprint.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote vs Alternatives',
        itemHeadings: true,
        content: [
          '**DoodleNote overlaps with meeting notetakers and dictation apps; PromptQuorum has not compared it with them hands-on.** The tools below are in the directory and are described from their own reviews.',
        ],
        columns: ['Tool', 'Noted in sources'],
        rows: [
          { 'Tool': 'DoodleNote', 'Noted in sources': 'MIT; Mac/Windows beta; meeting notes and dictation' },
          { 'Tool': '[Minutes](/power-local-llm/minutes-review)', 'Noted in sources': 'MIT; Mac/Windows/Linux; Markdown memory for agents' },
          { 'Tool': '[Anarlog](/power-local-llm/anarlog-review)', 'Noted in sources': 'MIT; Mac/Windows/Linux; bot-free meeting notepad' },
          { 'Tool': '[Meetily](/power-local-llm/meetily-review)', 'Noted in sources': 'MIT; Mac/Windows; meeting notes' },
          { 'Tool': '[Amical](/power-local-llm/amical-review)', 'Noted in sources': 'MIT; Mac/Windows; dictation' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Do I need an account to use DoodleNote?',
            a: 'According to the maker, the local app does not need a DoodleNote account. An account is needed for the optional Sync service, and an external AI provider needs its own API account. The website asks for an email address before the download.',
          },
          {
            q: 'Does DoodleNote transcribe on my computer or in the cloud?',
            a: 'According to the maker, transcription runs on your computer: a Swift engine on Apple Silicon and a packaged local speech engine on Windows. Setup downloads the speech models. PromptQuorum did not test accuracy or measure speed.',
          },
          {
            q: 'Which AI writes the notes?',
            a: 'You choose in Settings. According to the maker, a downloaded local model (the privacy policy names Qwen, Llama and Gemma, and Ollama on localhost) keeps the content on your computer, while an external provider with your own API key (Anthropic, OpenAI, xAI or Google Gemini per the policy) receives the content of the request. PromptQuorum did not test any model.',
          },
          {
            q: 'Is DoodleNote free?',
            a: 'According to the maker, the local app is free, needs no account and has no meeting limits, and optional hosted Sync costs $10 per user per month. The code is MIT licensed, while the name and mascot are reserved trademarks. Local models and libraries keep their own licenses, according to the README. Using an external AI provider is billed by that provider. PromptQuorum read the pricing page and the README for this.',
          },
          {
            q: 'Which platforms does DoodleNote run on?',
            a: 'According to the maker, macOS on Apple Silicon (macOS 14 or later) is supported and Windows 10 and 11 (64-bit) is a beta with an unsigned installer. The README lists an iPhone app as in development and Bark dictation as Mac-only. PromptQuorum did not run the installers.',
          },
          {
            q: 'What is Bark?',
            a: 'According to the maker, Bark is a dictation feature included for Apple Silicon Macs: you press a shortcut, speak, and your words are typed into the app you are using. The maker says speech is recognized on the Mac, audio is not kept, and Bark stays off until you turn it on in Settings. PromptQuorum did not test it.',
          },
          {
            q: 'What leaves my computer if I turn on Sync?',
            a: 'According to the privacy policy, Sync uploads the meeting content you choose, such as titles, notes, transcripts, speaker labels, folders and attachments, but not recording audio. Share links can be opened by anyone who has them until they expire or are revoked. PromptQuorum did not inspect the traffic.',
          },
          {
            q: 'Do I have to tell people that I am recording them?',
            a: 'That depends on where you and the other participants are, and many places require consent to record a call. The maker\'s terms say you are responsible for obtaining any consent required. Check the rules that apply to you; this is not legal advice.',
          },
          {
            q: 'Can an AI assistant read my notes?',
            a: 'According to the maker, an opt-in, read-only local MCP server lets compatible assistants search your notes and transcripts, and a hosted option reads the Sync copy. The maker adds that the assistant you connect may send what it reads to its own provider. PromptQuorum did not test any client.',
          },
          {
            q: 'Where is the source code, and how often does it update?',
            a: 'The source is public under the MIT license in the [GitHub repository](https://github.com/Onyx-Dev-Labs/doodle-note). Version 1.0.2 was released on 21 December 2026, and the changelog lists 1.0.0 on 9 November, 1.0.1 on 12 November and 1.0.2 on 21 December 2026. With releases this frequent, features described here may already have changed.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**DoodleNote is worth a look if you want meeting notes without a bot, on an Apple Silicon Mac, with the choice of a local notes model or your own API account.**',
          'On paper it covers a lot and is actively developed: version 1.0.2 came out on 21 December 2026, and the maker says audio stays on your computer, with Sync and external providers as opt-in exceptions. The code and licence are public.',
          'The trade-offs are real too: the repository was created in July 2026, Windows is an unsigned beta, Intel Macs and Linux are not covered, the iPhone app is not released, no company address or imprint was found, and PromptQuorum has tested none of it. Try it on a short, consented recording before relying on it.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[DoodleNote website](https://www.doodlenote.ai) — features, platforms and downloads, read on 24 December 2026.',
          '[Pricing page](https://www.doodlenote.ai/pricing) — the maker\'s plan and licence statements, read on 24 December 2026.',
          '[Privacy policy](https://www.doodlenote.ai/privacy) — the maker\'s statements on data (effective 29 October 2026), read on 24 December 2026.',
          '[Terms of service](https://www.doodlenote.ai/terms) — licence, billing and recording responsibility, read on 24 December 2026.',
          '[Changelog](https://www.doodlenote.ai/changelog) — release notes up to 1.0.2, read on 24 December 2026.',
          '[Help and guides](https://www.doodlenote.ai/help) — install, notes model, what stays local and agent access, read on 24 December 2026.',
          '[GitHub repository](https://github.com/Onyx-Dev-Labs/doodle-note) — license, README and security policy, read on 24 December 2026.',
          '[GitHub releases](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — release dates and macOS files, read on 24 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — text-to-speech, speech-to-text and voice agents side by side.',
          '[Minutes Review](/power-local-llm/minutes-review) — meeting and dictation memory saved as Markdown files.',
          '[Anarlog Review](/power-local-llm/anarlog-review) — a bot-free open-source meeting notepad.',
          '[Meetily Review](/power-local-llm/meetily-review) — an open-source meeting notetaker for Mac and Windows.',
          '[Amical Review](/power-local-llm/amical-review) — open-source dictation for Mac and Windows.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-de.webp',
    title: 'DoodleNote-Rezension: Lokale Meeting-Notizen und Bark-Diktat für Mac und Windows',
    seoTitle: 'DoodleNote-Rezension: Lokale Meeting-Notizen und Diktat',
    intro:
      'DoodleNote 1.0.2 ist eine Desktop-App von Onyx Dev Labs unter MIT-Lizenz, die Meetings auf Ihrem eigenen Computer aufnimmt, auf dem Gerät transkribiert und aus dem Transkript und Ihren groben Notizen eine Zusammenfassung erstellt. Laut Hersteller braucht die lokale App kein Konto und hat keine Meeting-Limits; die Notizen stammen von einem heruntergeladenen lokalen Modell oder von einem API-Schlüssel, den Sie selbst angeben, und der optionale Dienst Sync kostet 10 US-Dollar pro Nutzer und Monat. Eine Diktierfunktion namens Bark tippt in jede Mac-App. Diese Rezension stützt sich auf die offizielle Website, die Datenschutzerklärung, die Nutzungsbedingungen und das GitHub-Repository mit seinen Releases, gelesen am 24. Dezember 2026. PromptQuorum hat die App nicht praktisch getestet.',
    metaDescription:
      'DoodleNote: MIT-App mit Transkription auf dem Gerät; Notizen per lokalem Modell oder API-Schlüssel. Sync laut Hersteller 10 US-Dollar/Monat. Ungetestet.',
    twitterDescription:
      'DoodleNote: Meeting-Notizen-App unter MIT-Lizenz für Mac und Windows mit Transkription auf dem Gerät, KI-Notizen per lokalem Modell oder eigenem Schlüssel und Bark-Diktat. Laut Hersteller; ungetestet.',
    audience:
      'Menschen mit vielen Calls, die Notizen ohne Meeting-Bot wollen, Mac-Nutzer, die in jede App diktieren möchten, und Leser, die eine App mit öffentlichem Code bevorzugen, deren Notizen ein lokales Modell schreiben kann',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DoodleNote Rezension',
    targetKeywords: [
      'DoodleNote Rezension',
      'lokale Meeting-Notizen App',
      'Meeting-Transkription ohne Bot',
      'Meeting-Notizen auf dem Gerät Mac',
      'quelloffener Meeting-Notizen-Assistent',
      'Bark Diktat Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote ist eine Desktop-App unter MIT-Lizenz, die Meetings aufnimmt, auf dem Gerät transkribiert und Notizen mit einem lokalen Modell oder Ihrem eigenen API-Schlüssel schreibt.** Laut Hersteller (gelesen am 24. Dezember 2026) braucht die lokale App kein Konto; Sync ist optional und kostet 10 US-Dollar pro Nutzer und Monat. PromptQuorum hat sie nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was ist DoodleNote, und für wen ist es gedacht?',
        answer:
          'DoodleNote ist eine offen auf GitHub von Onyx Dev Labs entwickelte App für Meeting-Notizen. Sie eignet sich für Menschen, die Anrufe ohne Bot im Meeting aufnehmen, Transkripte auf dem eigenen Computer behalten und Notizen von einem lokalen Modell, wie der Hersteller es beschreibt, oder über ihr eigenes API-Konto schreiben lassen möchten.',
        bullets: [
          'MIT-Lizenz; unterstützt wird macOS (Apple Silicon, macOS 14 oder neuer), Windows 10 und 11 ist eine Beta mit nicht signiertem Installer; eine iPhone-App ist als in Entwicklung aufgeführt.',
          'Die Aufnahme läuft von Ihrer Seite des Anrufs, ohne dass ein Bot beitritt; laut Hersteller wird das Audio auf Ihrem Computer transkribiert, und Sync lädt keine Aufnahmen hoch.',
          'Notizen können von einem heruntergeladenen lokalen Modell oder von einem externen Anbieter über Ihren eigenen API-Schlüssel stammen; im zweiten Fall geht der Transkriptinhalt an diesen Anbieter.',
          'Bark, das eingebaute Diktat für Apple-Silicon-Macs, tippt gesprochenen Text in jede App; laut Hersteller wird Sprache auf dem Mac erkannt und kein Audio gespeichert.',
          'Version 1.0.2 erschien am 21. Dezember 2026, am selben Tag wie die letzte Code-Änderung im Hauptzweig (letztes Upstream-Update, keine Veraltet-Warnung).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Überblick', anchor: 'overview' },
      { label: 'So bekommen Sie die App', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was sich nicht verifizieren ließ', anchor: 'who-should-not-use' },
      { label: 'Alternativen', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Laut Hersteller ist DoodleNote eine Local-first-Desktop-App, die Meetings ohne Bot aufnimmt, auf Ihrem Computer transkribiert und Notizen mit einem heruntergeladenen lokalen Modell oder einem von Ihnen angegebenen API-Schlüssel schreibt.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich ein Notizbuch vor, das von Ihrer Seite eines Anrufs mithört: Sie starten die Aufnahme, tippen ein paar Zeilen, und die App verbindet Ihre Stichpunkte mit einem Transkript vom Gerät zu einer Zusammenfassung mit Entscheidungen und nächsten Schritten. Wo die Zusammenfassung geschrieben wird, entscheiden Sie: auf Ihrem Computer mit einem lokalen Modell oder bei einem externen Anbieter mit Ihrem eigenen Schlüssel.',
          },
        ],
        items: [
          'Laden Sie den Installer von der offiziellen Website herunter: ein DMG für Apple-Silicon-Macs (macOS 14 oder neuer) oder einen Beta-Installer für Windows 10 und 11.',
          'Aufnahme und Transkription laufen laut Hersteller auf Ihrem Computer; die lokale App braucht kein DoodleNote-Konto und hat laut Hersteller keine Meeting-Limits.',
          'Wählen Sie in den Einstellungen ein Notizmodell: ein heruntergeladenes lokales Modell oder einen externen Anbieter mit eigenem API-Schlüssel; dann geht der Inhalt Ihrer Anfrage an diesen Anbieter.',
          'Sync, Freigabe-Links, Workspaces und gehosteter Agentenzugriff sind optional; der Hersteller nennt für Sync 10 US-Dollar pro Nutzer und Monat und sagt, dass es Meeting-Inhalte, aber kein Aufnahme-Audio hochlädt.',
          'PromptQuorum hat die App nicht getestet; Transkriptionsgenauigkeit, Notizqualität und die Datenangaben sind daher nicht überprüft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das Aufnehmen anderer Personen kann deren Einwilligung erfordern, je nachdem, wo Sie und sie sich befinden. Laut den Nutzungsbedingungen des Herstellers sind Sie dafür verantwortlich, jede nötige Einwilligung zum Aufnehmen, Transkribieren, Speichern oder Teilen eines Gesprächs einzuholen. Prüfen Sie die für Sie geltenden Regeln, bevor Sie einen Anruf aufnehmen. Das ist keine Rechtsberatung.',
          },
          {
            type: 'note',
            text: 'Laut Datenschutzerklärung des Herstellers verlässt ein Meeting Ihr Gerät nur, wenn Sie eine optionale Cloud-Funktion einschalten oder die App auf einen externen KI-Anbieter richten; bei einem externen Anbieter können Meeting-Titel, Transkripte, Notizen, Sprecherbezeichnungen und Ihre Fragen an ihn gehen. PromptQuorum hat den Netzwerkverkehr nicht geprüft und kann diese Angaben daher nicht über das hinaus bestätigen, was der Hersteller schreibt.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Überblick',
        content: [
          '**DoodleNote ist eine Meeting-Notizen-App unter MIT-Lizenz, die Mikrofon und die Gegenseite eines Anrufs aufnimmt, auf dem Gerät transkribiert und Notizen entwirft, für macOS und als Windows-Beta.**',
          'Die App wird offen unter [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note) entwickelt und stammt von Onyx Dev Labs, das die Datenschutzerklärung als Betreiber nennt. Das Repository wurde im Juli 2026 angelegt, Version 1.0.2 erschien am 21. Dezember 2026, und der Hauptzweig wurde am selben Tag geändert; das letzte Upstream-Update ist also der 21. Dezember 2026, und es gilt keine Warnung vor einem veralteten Projekt. PromptQuorum fand auf den Seiten des Herstellers keine Firmenadresse, kein Impressum und keine Angabe zum anwendbaren Recht und kann daher nicht sagen, in welchem Land das Unternehmen sitzt.',
          'Laut README und Website verbindet DoodleNote Ihre groben Notizen mit dem Transkript zu einer Zusammenfassung mit Entscheidungen, Aufgaben und Verantwortlichen, behält bearbeitbare Sprecherbezeichnungen und Zeitstempel und lässt Sie Fragen über mehrere Meetings hinweg stellen. Hinzu kommen Ordner, Suche, Notizvorlagen, Kalender-Hinweise für Microsoft 365 und Google Kalender sowie ein optionaler schreibgeschützter MCP-Server für kompatible KI-Werkzeuge. Bark, eine Diktierfunktion für Apple-Silicon-Macs, ist enthalten.',
          'PromptQuorum hat die App nicht ausgeführt und weder Transkriptionsgenauigkeit, Sprecherbezeichnungen, Diktierqualität noch die Qualität der Notizen eines Modells geprüft.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'So bekommen Sie die App',
        content: [
          '**Sie laden den Installer von der offiziellen Website herunter, die zuerst eine E-Mail-Adresse verlangt; die GitHub-Release-Seite listet außerdem das macOS-DMG und -ZIP.**',
          'Das Release v1.0.2 auf GitHub listet ein DMG und ein ZIP für Apple-Silicon-Macs. Die Website bietet einen macOS-Download und einen Windows-Beta-Download an. Laut Datenschutzerklärung werden bei einer Download-Anfrage E-Mail-Adresse, Plattform und Ihre Entscheidung zu Marketing-E-Mails gespeichert. Die App aktualisiert sich laut Changelog des Herstellers selbst.',
        ],
        columns: ['Plattform', 'Paket'],
        rows: [
          { 'Plattform': 'macOS (Apple Silicon)', 'Paket': 'DMG von Website oder GitHub-Release' },
          { 'Plattform': 'Windows 10 / 11 (x64)', 'Paket': 'Installer, Beta, nicht signiert' },
          { 'Plattform': 'iPhone / iPad', 'Paket': 'In Entwicklung, kein Release' },
          { 'Plattform': '[Quellcode](https://github.com/Onyx-Dev-Labs/doodle-note)', 'Paket': 'MIT; Build mit pnpm' },
        ],
        note: 'Laden Sie die App von der [offiziellen Website](https://www.doodlenote.ai) herunter; die [GitHub-Release-Seite](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest) listet die macOS-Dateien. PromptQuorum hat die Installer nicht ausgeführt. Laut Installationsanleitung ist der Windows-Installer nicht signiert, daher warnt SmartScreen vor der Installation; prüfen Sie, dass der Installer von der offiziellen Download-Seite stammt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        content: [
          '**DoodleNote braucht einen Apple-Silicon-Mac mit macOS 14 oder neuer oder einen 64-Bit-PC mit Windows 10 oder 11; die gelesenen Quellen nennen keinen Mindestwert für Arbeitsspeicher oder GPU.**',
          'Die Liste stammt aus Installationsanleitung und README. Sprachmodelle und lokale Notizmodelle werden in der App heruntergeladen, und die angebotenen Modelle hängen von Ihrem Gerät ab. PromptQuorum hat weder Speicherbedarf noch Geschwindigkeit oder Platzbedarf gemessen.',
        ],
        columns: ['Punkt', 'Angegebener Wert'],
        rows: [
          { 'Punkt': 'macOS', 'Angegebener Wert': 'Apple Silicon, macOS 14 oder neuer' },
          { 'Punkt': 'Windows', 'Angegebener Wert': '64-Bit Windows 10 oder 11, Beta' },
          { 'Punkt': 'Bark-Diktat', 'Angegebener Wert': 'Nur macOS, Apple Silicon' },
          { 'Punkt': 'Notizmodell', 'Angegebener Wert': 'Lokales Modell oder eigener API-Schlüssel' },
          { 'Punkt': 'Speicher und GPU', 'Angegebener Wert': 'Nicht angegeben' },
        ],
        note: 'Laut Installationsanleitung sollten Sie für den Installer und die ersten Modell-Downloads eine Internetverbindung bereithalten und bei einem Setup-Fehler den freien Speicherplatz prüfen. Ist die lokale Erzeugung langsam, empfiehlt sie, speicherhungrige Apps zu schließen und, falls angeboten, ein kleineres unterstütztes Modell zu wählen.',
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**DoodleNote ist zuerst Rekorder und Notizschreiber; Bark-Diktat, Fragen an die Notizen und Agentenzugriff ergänzen das.** Alle Punkte unten sind Herstellerangaben aus README, Website und Hilfeartikeln.',
        ],
        items: [
          'Aufnahme: nimmt Ihr Mikrofon und den Systemton der Gegenseite auf Mac und Windows auf, ohne Bot im Anruf und mit kalenderbasierten Hinweisen zum Starten und Beenden.',
          'Transkription: läuft auf Ihrem Computer; auf Apple Silicon über eine Swift-Engine auf Basis von FluidAudio, unter Windows über eine mitgelieferte lokale Sprach-Engine, deren Modell laut Changelog gegen eine fest hinterlegte Prüfsumme geprüft wird.',
          'Notizen: Ihre groben Notizen und das Transkript werden zu einer Zusammenfassung mit Entscheidungen, Aufgaben und Verantwortlichen; bearbeitbare Sprecherbezeichnungen und Zeitstempel bleiben erhalten, dazu kommen Vorlagen, Ordner und Volltextsuche.',
          'Fragen: Stellen Sie eine Frage zu einem Meeting oder meetingübergreifend und erhalten Sie eine Antwort mit Quellenangaben.',
          'Notizmodell: ein heruntergeladenes lokales Modell oder ein externer Anbieter über Ihr eigenes API-Konto; die Datenschutzerklärung nennt Qwen, Llama und Gemma als lokale Modelle, Ollama auf localhost sowie Anthropic, OpenAI, xAI und Google Gemini als Anbieter.',
          'Bark: Auf Apple-Silicon-Macs startet ein Tastenkürzel ein Diktat, das in die gerade genutzte App tippt; es ist aus, bis Sie es einschalten, mit optionalem Modus „nur meine Stimme“, leichter oder voller Textbereinigung und persönlichem Wörterbuch.',
          'Agenten: Ein optionaler, schreibgeschützter lokaler MCP-Server lässt kompatible KI-Werkzeuge Ihre Notizen und Transkripte durchsuchen; eine gehostete MCP-Variante liest die Sync-Kopie.',
          'Sync und Teilen: optionales kostenpflichtiges Sync für Geräte, eine Web-Bibliothek, schreibgeschützte Freigabe-Links und Team-Workspaces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Laut Hersteller laufen Aufnahme, Transkription und Speicherung auf Ihrem Computer, und Daten verlassen ihn nur, wenn Sie eine optionale Cloud-Funktion aktivieren oder einen externen KI-Anbieter wählen; PromptQuorum hat den Netzwerkverkehr nicht geprüft und kann das nicht bestätigen.**',
          'Die Datenschutzerklärung, gültig ab 29. Oktober 2026, sagt, DoodleNote könne Meetings auf Ihrem Gerät ohne Konto aufnehmen, transkribieren, speichern, durchsuchen und zusammenfassen, und Sync lade kein Meeting-Audio hoch. Der Hersteller verkaufe keine personenbezogenen Daten und nutze Meeting-Inhalte nicht für Werbung.',
          'Wählen Sie einen externen KI-Anbieter, können laut Erklärung Meeting-Titel, Transkripte, Notizen, Sprecherbezeichnungen, Fragen und relevanter Gesprächsverlauf an ihn gehen, während Meeting-Audio für die Notizerzeugung nicht gesendet wird; lokale Modelle und Ollama erfordern nicht, dass DoodleNote diese Inhalte erhält. Aktivieren Sie Sync, werden Notizen, Transkripte und Anhänge in den gehosteten Dienst des Herstellers hochgeladen, der laut Erklärung Anbieter wie Vercel, Neon und Stripe nutzt. Wer einen aktiven öffentlichen Freigabe-Link hat, kann die geteilten Inhalte öffnen, bis er abläuft oder widerrufen wird.',
          'Laut Hersteller ist der Code unter MIT-Lizenz öffentlich, sodass sich der Datenfluss prüfen lässt, und Sicherheitslücken werden über einen privaten GitHub-Prozess gemeldet. Die Nutzungsbedingungen des Herstellers legen die Verantwortung für die Aufnahme-Einwilligung auf Sie. PromptQuorum hat nichts davon geprüft.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        content: [
          '**DoodleNote passt zu Menschen, die Meeting-Notizen ohne Bot wollen und mit einer jungen, sich schnell ändernden App zurechtkommen.**',
        ],
        items: [
          'Menschen mit Apple-Silicon-Macs, die viele Calls haben und Transkripte und Zusammenfassungen auf dem eigenen Computer behalten möchten, wie der Hersteller es beschreibt.',
          'Mac-Nutzer, die zusätzlich in jede App diktieren möchten, was Bark in derselben Installation mitbringt.',
          'Leser, die zwischen einem lokalen Notizmodell und ihrem eigenen API-Konto wählen möchten.',
          'Nutzer, die ein Projekt mit öffentlichem Code und öffentlicher Lizenz bevorzugen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was sich nicht verifizieren ließ',
        content: [
          '**DoodleNote passt in manchen Situationen schlecht, und mehrere Angaben bleiben unverifiziert.**',
        ],
        items: [
          'Nicht geeignet: Intel-Mac-Nutzer; das Release listet nur Apple-Silicon-Builds.',
          'Nicht geeignet: Linux-Nutzer, da kein Linux-Build aufgeführt ist.',
          'Nicht geeignet: wer heute eine iPhone-App braucht; das README führt sie als in Entwicklung.',
          'Nicht geeignet: wer einen codesignierten Windows-Installer braucht; der Hersteller nennt den Windows-Build eine nicht signierte Beta.',
          'Unverifiziert: Transkriptionsgenauigkeit, Sprecherbezeichnungen, Diktierqualität, Geschwindigkeit und die Qualität der Notizen eines Modells. PromptQuorum hat die App nicht ausgeführt.',
          'Unverifiziert: die Herstellerangaben, dass Audio auf Ihrem Computer bleibt und Sync keine Aufnahmen hochlädt; PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          'Unverifiziert: wie viel Speicher ein bestimmtes lokales Modell braucht und welche lokalen Modelle Ihrem Gerät angeboten werden.',
          'Unverifiziert: in welchem Land das Unternehmen sitzt. Datenschutzerklärung und Nutzungsbedingungen nennen Onyx Dev Labs, aber keine Adresse, und PromptQuorum fand kein Impressum.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote im Vergleich zu Alternativen',
        itemHeadings: true,
        content: [
          '**DoodleNote überschneidet sich mit Meeting-Notiz-Werkzeugen und Diktier-Apps; PromptQuorum hat es nicht praktisch mit ihnen verglichen.** Die folgenden Werkzeuge stehen im Verzeichnis und werden anhand ihrer eigenen Rezensionen beschrieben.',
        ],
        columns: ['Werkzeug', 'In Quellen genannt'],
        rows: [
          { 'Werkzeug': 'DoodleNote', 'In Quellen genannt': 'MIT; Mac/Windows-Beta; Meeting-Notizen und Diktat' },
          { 'Werkzeug': '[Minutes](/de/power-local-llm/minutes-review)', 'In Quellen genannt': 'MIT; Mac/Windows/Linux; Markdown-Gedächtnis für Agenten' },
          { 'Werkzeug': '[Anarlog](/de/power-local-llm/anarlog-review)', 'In Quellen genannt': 'MIT; Mac/Windows/Linux; Notizblock ohne Bot' },
          { 'Werkzeug': '[Meetily](/de/power-local-llm/meetily-review)', 'In Quellen genannt': 'MIT; Mac/Windows; Meeting-Notizen' },
          { 'Werkzeug': '[Amical](/de/power-local-llm/amical-review)', 'In Quellen genannt': 'MIT; Mac/Windows; Diktat' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Brauche ich ein Konto, um DoodleNote zu nutzen?',
            a: 'Laut Hersteller braucht die lokale App kein DoodleNote-Konto. Ein Konto ist für den optionalen Dienst Sync nötig, und ein externer KI-Anbieter braucht sein eigenes API-Konto. Die Website verlangt vor dem Download eine E-Mail-Adresse.',
          },
          {
            q: 'Transkribiert DoodleNote auf meinem Computer oder in der Cloud?',
            a: 'Laut Hersteller läuft die Transkription auf Ihrem Computer: mit einer Swift-Engine auf Apple Silicon und einer mitgelieferten lokalen Sprach-Engine unter Windows. Das Setup lädt die Sprachmodelle herunter. PromptQuorum hat weder Genauigkeit getestet noch Geschwindigkeit gemessen.',
          },
          {
            q: 'Welche KI schreibt die Notizen?',
            a: 'Sie wählen das in den Einstellungen. Laut Hersteller hält ein heruntergeladenes lokales Modell (die Datenschutzerklärung nennt Qwen, Llama und Gemma sowie Ollama auf localhost) den Inhalt auf Ihrem Computer, während ein externer Anbieter mit Ihrem eigenen API-Schlüssel (laut Erklärung Anthropic, OpenAI, xAI oder Google Gemini) den Inhalt der Anfrage erhält. PromptQuorum hat kein Modell getestet.',
          },
          {
            q: 'Ist DoodleNote kostenlos?',
            a: 'Laut Hersteller ist die lokale App kostenlos, braucht kein Konto und hat keine Meeting-Limits, und das optionale gehostete Sync kostet 10 US-Dollar pro Nutzer und Monat. Der Code steht unter MIT-Lizenz, während Name und Maskottchen geschützte Marken sind. Lokale Modelle und Bibliotheken behalten laut README ihre eigenen Lizenzen. Ein externer KI-Anbieter wird von diesem abgerechnet. PromptQuorum hat dafür die Preisseite und das README gelesen.',
          },
          {
            q: 'Auf welchen Plattformen läuft DoodleNote?',
            a: 'Laut Hersteller wird macOS auf Apple Silicon (macOS 14 oder neuer) unterstützt, und Windows 10 und 11 (64-Bit) ist eine Beta mit nicht signiertem Installer. Das README führt eine iPhone-App als in Entwicklung und Bark-Diktat als Mac-only. PromptQuorum hat die Installer nicht ausgeführt.',
          },
          {
            q: 'Was ist Bark?',
            a: 'Laut Hersteller ist Bark eine für Apple-Silicon-Macs enthaltene Diktierfunktion: Sie drücken ein Tastenkürzel, sprechen, und Ihre Worte werden in die gerade genutzte App getippt. Der Hersteller sagt, Sprache werde auf dem Mac erkannt, Audio nicht gespeichert, und Bark bleibe aus, bis Sie es in den Einstellungen einschalten. PromptQuorum hat es nicht getestet.',
          },
          {
            q: 'Was verlässt meinen Computer, wenn ich Sync einschalte?',
            a: 'Laut Datenschutzerklärung lädt Sync die von Ihnen gewählten Meeting-Inhalte hoch, etwa Titel, Notizen, Transkripte, Sprecherbezeichnungen, Ordner und Anhänge, aber kein Aufnahme-Audio. Freigabe-Links kann jeder öffnen, der sie hat, bis sie ablaufen oder widerrufen werden. PromptQuorum hat den Datenverkehr nicht geprüft.',
          },
          {
            q: 'Muss ich Personen sagen, dass ich sie aufnehme?',
            a: 'Das hängt davon ab, wo Sie und die anderen Teilnehmer sind, und an vielen Orten ist für die Aufnahme eines Anrufs eine Einwilligung nötig. Laut den Nutzungsbedingungen des Herstellers sind Sie für jede erforderliche Einwilligung verantwortlich. Prüfen Sie die für Sie geltenden Regeln; das ist keine Rechtsberatung.',
          },
          {
            q: 'Kann ein KI-Assistent meine Notizen lesen?',
            a: 'Laut Hersteller lässt ein optionaler, schreibgeschützter lokaler MCP-Server kompatible Assistenten Ihre Notizen und Transkripte durchsuchen, und eine gehostete Variante liest die Sync-Kopie. Der Hersteller fügt hinzu, dass der angebundene Assistent das Gelesene an seinen eigenen Anbieter senden kann. PromptQuorum hat keinen Client getestet.',
          },
          {
            q: 'Wo liegt der Quellcode, und wie oft gibt es Updates?',
            a: 'Der Quellcode ist unter MIT-Lizenz im [GitHub-Repository](https://github.com/Onyx-Dev-Labs/doodle-note) öffentlich. Version 1.0.2 erschien am 21. Dezember 2026, und der Changelog listet 1.0.0 am 9. November, 1.0.1 am 12. November und 1.0.2 am 21. Dezember 2026. Bei so häufigen Releases können sich hier beschriebene Funktionen bereits geändert haben.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**DoodleNote ist einen Blick wert, wenn Sie Meeting-Notizen ohne Bot auf einem Apple-Silicon-Mac möchten, mit der Wahl zwischen einem lokalen Notizmodell und Ihrem eigenen API-Konto.**',
          'Auf dem Papier deckt es viel ab und wird aktiv entwickelt: Version 1.0.2 erschien am 21. Dezember 2026, und laut Hersteller bleibt das Audio auf Ihrem Computer, mit Sync und externen Anbietern als optionalen Ausnahmen. Code und Lizenz sind öffentlich.',
          'Die Nachteile sind ebenfalls real: Das Repository wurde im Juli 2026 angelegt, Windows ist eine nicht signierte Beta, Intel-Macs und Linux sind nicht abgedeckt, die iPhone-App ist nicht veröffentlicht, eine Firmenadresse oder ein Impressum wurde nicht gefunden, und PromptQuorum hat nichts davon getestet. Probieren Sie es an einer kurzen Aufnahme mit Einwilligung aus, bevor Sie sich darauf verlassen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[DoodleNote-Website](https://www.doodlenote.ai) — Funktionen, Plattformen und Downloads, gelesen am 24. Dezember 2026.',
          '[Preisseite](https://www.doodlenote.ai/pricing) — Angaben des Herstellers zu Tarif und Lizenz, gelesen am 24. Dezember 2026.',
          '[Datenschutzerklärung](https://www.doodlenote.ai/privacy) — Angaben des Herstellers zu Daten (gültig ab 29. Oktober 2026), gelesen am 24. Dezember 2026.',
          '[Nutzungsbedingungen](https://www.doodlenote.ai/terms) — Lizenz, Abrechnung und Verantwortung für Aufnahmen, gelesen am 24. Dezember 2026.',
          '[Changelog](https://www.doodlenote.ai/changelog) — Release Notes bis 1.0.2, gelesen am 24. Dezember 2026.',
          '[Hilfe und Anleitungen](https://www.doodlenote.ai/help) — Installation, Notizmodell, was lokal bleibt und Agentenzugriff, gelesen am 24. Dezember 2026.',
          '[GitHub-Repository](https://github.com/Onyx-Dev-Labs/doodle-note) — Lizenz, README und Sicherheitsrichtlinie, gelesen am 24. Dezember 2026.',
          '[GitHub-Releases](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — Release-Daten und macOS-Dateien, gelesen am 24. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Text-to-Speech, Speech-to-Text und Sprachagenten nebeneinander.',
          '[Minutes-Rezension](/de/power-local-llm/minutes-review) — Meeting- und Diktat-Gedächtnis als Markdown-Dateien.',
          '[Anarlog-Rezension](/de/power-local-llm/anarlog-review) — ein quelloffener Meeting-Notizblock ohne Bot.',
          '[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein quelloffener Meeting-Notizen-Assistent für Mac und Windows.',
          '[Amical-Rezension](/de/power-local-llm/amical-review) — quelloffenes Diktat für Mac und Windows.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-fr.webp',
    title: 'Test de DoodleNote : notes de réunion locales et dictée Bark pour Mac et Windows',
    seoTitle: 'Test de DoodleNote : notes de réunion locales et dictée',
    intro:
      'DoodleNote 1.0.2 est une application de bureau d\'Onyx Dev Labs sous licence MIT qui enregistre les réunions depuis votre propre ordinateur, les transcrit sur l\'appareil et transforme la transcription et vos notes brutes en résumé. Selon le fabricant, l\'application locale n\'exige aucun compte et n\'impose aucune limite de réunions ; les notes proviennent d\'un modèle local téléchargé ou d\'une clé API que vous fournissez, et le service Sync optionnel coûte 10 dollars américains par utilisateur et par mois. Une fonction de dictée appelée Bark saisit le texte dans n\'importe quelle application du Mac. Ce test s\'appuie sur le site officiel, la politique de confidentialité, les conditions d\'utilisation et le dépôt GitHub avec ses versions, lus le 24 décembre 2026. PromptQuorum n\'a pas testé l\'application en conditions réelles.',
    metaDescription:
      'DoodleNote : app MIT qui transcrit les réunions sur l\'appareil ; notes par modèle local ou clé API. Sync à 10 dollars/mois selon le fabricant. Non testé.',
    twitterDescription:
      'DoodleNote : application de notes de réunion sous licence MIT pour Mac et Windows, transcription sur l\'appareil, notes par modèle local ou clé personnelle, dictée Bark. Selon le fabricant ; non testé.',
    audience:
      'Les personnes qui enchaînent les appels et veulent des notes sans bot de réunion, les utilisateurs de Mac qui souhaitent dicter dans n\'importe quelle application, et les lecteurs qui préfèrent une application au code public dont les notes peuvent être rédigées par un modèle local',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test DoodleNote',
    targetKeywords: [
      'test DoodleNote',
      'application de notes de réunion locale',
      'transcription de réunion sans bot',
      'notes de réunion sur l\'appareil Mac',
      'assistant de notes de réunion open source',
      'dictée Bark Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote est une application de bureau sous licence MIT qui enregistre les réunions, les transcrit sur l\'appareil et rédige les notes avec un modèle local ou votre propre clé API.** Selon le fabricant (lu le 24 décembre 2026), l\'application locale n\'exige aucun compte ; Sync est optionnel et coûte 10 dollars américains par utilisateur et par mois. PromptQuorum ne l\'a pas testée.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que DoodleNote et à qui s\'adresse-t-il ?',
        answer:
          'DoodleNote est une application de notes de réunion développée à découvert sur GitHub par Onyx Dev Labs. Elle convient à ceux qui veulent enregistrer des appels sans bot dans la réunion, garder les transcriptions sur leur propre ordinateur et faire rédiger les notes par un modèle local, comme le décrit le fabricant, ou par leur propre compte API.',
        bullets: [
          'Licence MIT ; macOS (Apple Silicon, macOS 14 ou ultérieur) est la plateforme prise en charge et Windows 10 et 11 est une bêta avec un installateur non signé ; une application iPhone est indiquée comme en développement.',
          'La capture se fait de votre côté de l\'appel, sans bot qui rejoint la réunion ; selon le fabricant, l\'audio est transcrit sur votre ordinateur et Sync ne téléverse pas les enregistrements.',
          'Les notes peuvent venir d\'un modèle local téléchargé ou d\'un fournisseur externe via votre propre clé API ; dans ce second cas, le contenu de la transcription part chez ce fournisseur.',
          'Bark, la dictée intégrée pour les Mac Apple Silicon, saisit le texte parlé dans n\'importe quelle application ; selon le fabricant, la parole est reconnue sur le Mac et l\'audio n\'est pas conservé.',
          'La version 1.0.2 est sortie le 21 décembre 2026, le jour de la dernière modification du code sur la branche principale (dernière mise à jour amont, pas d\'avertissement d\'obsolescence).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Présentation', anchor: 'overview' },
      { label: 'Comment l\'obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Confidentialité et flux de données', anchor: 'privacy' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce qui n\'a pas pu être vérifié', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Pour aller plus loin', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Selon le fabricant, DoodleNote est une application de bureau « local d\'abord » qui enregistre les réunions sans bot, les transcrit sur votre ordinateur et rédige les notes avec un modèle local téléchargé ou une clé API que vous fournissez.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez un carnet qui écoute de votre côté d\'un appel : vous lancez l\'enregistrement, vous griffonnez quelques lignes, et l\'application réunit vos notes et une transcription faite sur l\'appareil en un résumé avec décisions et prochaines étapes. L\'endroit où le résumé est rédigé est votre choix : sur votre ordinateur avec un modèle local, ou chez un fournisseur externe avec votre propre clé.',
          },
        ],
        items: [
          'Téléchargez l\'installateur sur le site officiel : un DMG pour les Mac Apple Silicon (macOS 14 ou ultérieur) ou un installateur bêta pour Windows 10 et 11.',
          'La capture et la transcription s\'exécutent sur votre ordinateur, selon le fabricant ; l\'application locale n\'exige aucun compte DoodleNote et, d\'après le fabricant, n\'impose aucune limite de réunions.',
          'Choisissez un modèle de notes dans les réglages : un modèle local téléchargé, ou un fournisseur externe avec votre propre clé API, auquel cas le contenu de votre requête part chez ce fournisseur.',
          'Sync, les liens de partage, les espaces de travail et l\'accès d\'agent hébergé sont optionnels ; le fabricant fixe Sync à 10 dollars américains par utilisateur et par mois et indique qu\'il téléverse le contenu des réunions mais pas l\'audio des enregistrements.',
          'PromptQuorum n\'a pas testé l\'application : la précision de la transcription, la qualité des notes et les déclarations sur les données ne sont donc pas vérifiées.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Enregistrer d\'autres personnes peut exiger leur consentement, selon l\'endroit où vous et elles vous trouvez. Les conditions d\'utilisation du fabricant précisent que vous êtes responsable d\'obtenir tout consentement nécessaire pour enregistrer, transcrire, stocker ou partager une conversation. Vérifiez les règles qui s\'appliquent à vous avant d\'enregistrer un appel. Ceci n\'est pas un avis juridique.',
          },
          {
            type: 'note',
            text: 'Selon la politique de confidentialité du fabricant, une réunion ne quitte votre appareil que si vous activez une fonction cloud optionnelle ou orientez l\'application vers un fournisseur d\'IA externe ; avec un fournisseur externe, les titres de réunion, transcriptions, notes, étiquettes de locuteurs et vos questions peuvent lui être envoyés. PromptQuorum n\'a pas inspecté le trafic réseau et ne peut donc pas confirmer ces déclarations au-delà de ce que le fabricant écrit.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Présentation',
        content: [
          '**DoodleNote est une application de notes de réunion sous licence MIT qui enregistre le micro et l\'autre côté d\'un appel, transcrit sur l\'appareil et rédige des notes, pour macOS et en bêta pour Windows.**',
          'Développée à découvert sur [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note), elle est conçue par Onyx Dev Labs, que la politique de confidentialité désigne comme exploitant. Le dépôt a été créé en juillet 2026, la version 1.0.2 est sortie le 21 décembre 2026 et la branche principale a changé le même jour ; la dernière mise à jour amont est donc le 21 décembre 2026 et aucun avertissement de projet obsolète ne s\'applique. PromptQuorum n\'a trouvé sur les pages du fabricant ni adresse d\'entreprise, ni mentions légales, ni droit applicable, et ne peut donc pas dire dans quel pays l\'entreprise est établie.',
          'D\'après le README et le site, DoodleNote combine vos notes brutes et la transcription en un résumé avec décisions, actions et responsables, conserve des étiquettes de locuteurs modifiables et des horodatages, et permet de poser des questions sur l\'ensemble de vos réunions. Il ajoute des dossiers, la recherche, des modèles de notes, des invites calendrier pour Microsoft 365 et Google Agenda, ainsi qu\'un serveur MCP optionnel en lecture seule pour les outils d\'IA compatibles. Bark, une fonction de dictée pour les Mac Apple Silicon, est incluse.',
          'PromptQuorum n\'a pas exécuté l\'application et n\'a vérifié ni la précision de la transcription, ni les étiquettes de locuteurs, ni la qualité de la dictée, ni la qualité des notes d\'un modèle.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Comment l\'obtenir',
        content: [
          '**Vous téléchargez l\'installateur sur le site officiel, qui demande d\'abord une adresse e-mail ; la page des versions GitHub liste aussi le DMG et le ZIP pour macOS.**',
          'La version v1.0.2 sur GitHub liste un DMG et un ZIP pour les Mac Apple Silicon. Le site propose un téléchargement macOS et un téléchargement Windows bêta. Selon la politique de confidentialité, l\'adresse e-mail, la plateforme et votre choix concernant les e-mails marketing sont enregistrés lors d\'une demande de téléchargement. D\'après le journal des modifications du fabricant, l\'application se met à jour toute seule.',
        ],
        columns: ['Plateforme', 'Paquet'],
        rows: [
          { 'Plateforme': 'macOS (Apple Silicon)', 'Paquet': 'DMG du site ou de la version GitHub' },
          { 'Plateforme': 'Windows 10 / 11 (x64)', 'Paquet': 'Installateur, bêta, non signé' },
          { 'Plateforme': 'iPhone / iPad', 'Paquet': 'En développement, aucune version' },
          { 'Plateforme': '[Code source](https://github.com/Onyx-Dev-Labs/doodle-note)', 'Paquet': 'MIT ; build avec pnpm' },
        ],
        note: 'Téléchargez l\'application sur le [site officiel](https://www.doodlenote.ai) ; la [page des versions GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest) liste les fichiers macOS. PromptQuorum n\'a pas exécuté les installateurs. Selon le guide d\'installation, l\'installateur Windows n\'est pas signé, si bien que SmartScreen avertit avant l\'installation ; vérifiez qu\'il provient bien de la page de téléchargement officielle.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**DoodleNote exige un Mac Apple Silicon sous macOS 14 ou ultérieur, ou un PC Windows 10 ou 11 64 bits ; les sources lues ne publient aucun minimum de mémoire ni de GPU.**',
          'La liste provient du guide d\'installation et du README. Les modèles vocaux et les modèles de notes locaux sont téléchargés dans l\'application, et les modèles proposés dépendent de votre appareil. PromptQuorum n\'a mesuré ni l\'utilisation de la mémoire, ni la vitesse, ni l\'espace disque.',
        ],
        columns: ['Élément', 'Valeur indiquée'],
        rows: [
          { 'Élément': 'macOS', 'Valeur indiquée': 'Apple Silicon, macOS 14 ou ultérieur' },
          { 'Élément': 'Windows', 'Valeur indiquée': 'Windows 10 ou 11 64 bits, bêta' },
          { 'Élément': 'Dictée Bark', 'Valeur indiquée': 'macOS, Apple Silicon uniquement' },
          { 'Élément': 'Modèle de notes', 'Valeur indiquée': 'Modèle local ou clé API personnelle' },
          { 'Élément': 'Mémoire et GPU', 'Valeur indiquée': 'Non publiés' },
        ],
        note: 'Le guide d\'installation recommande de garder une connexion internet pour l\'installateur et les premiers téléchargements de modèles, et de vérifier l\'espace disque libre si l\'installation échoue. Si la génération locale est lente, il suggère de fermer les applications gourmandes en mémoire et de choisir un modèle pris en charge plus petit lorsqu\'il y en a un.',
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          '**DoodleNote est d\'abord un enregistreur et un rédacteur de notes ; la dictée Bark, les questions sur les notes et l\'accès d\'agent viennent autour.** Tous les points ci-dessous sont des déclarations du fabricant tirées du README, du site et des guides d\'aide.',
        ],
        items: [
          'Capture : enregistre votre micro et le son système de l\'autre côté sur Mac et Windows, sans bot dans l\'appel et avec des invites liées à l\'agenda pour démarrer et arrêter.',
          'Transcription : s\'exécute sur votre ordinateur ; sur Apple Silicon via un moteur Swift fondé sur FluidAudio, sous Windows via un moteur vocal local fourni, dont le modèle est vérifié par rapport à une somme de contrôle fixée, d\'après le journal des modifications.',
          'Notes : vos notes brutes et la transcription deviennent un résumé avec décisions, actions et responsables ; étiquettes de locuteurs modifiables et horodatages restent disponibles, avec modèles, dossiers et recherche plein texte.',
          'Questions : posez une question sur une réunion ou sur l\'ensemble de vos réunions et obtenez une réponse avec citations.',
          'Modèle de notes : un modèle local téléchargé, ou un fournisseur externe via votre propre compte API ; la politique de confidentialité cite Qwen, Llama et Gemma comme modèles locaux, Ollama sur localhost, et Anthropic, OpenAI, xAI et Google Gemini comme fournisseurs.',
          'Bark : sur les Mac Apple Silicon, un raccourci lance une dictée qui saisit le texte dans l\'application utilisée ; désactivée tant que vous ne l\'activez pas, avec un mode « ma voix seulement » optionnel, un nettoyage du texte léger ou complet et un dictionnaire personnel.',
          'Agents : un serveur MCP local optionnel en lecture seule permet aux outils d\'IA compatibles de chercher dans vos notes et transcriptions ; une option MCP hébergée lit la copie Sync.',
          'Sync et partage : Sync payant optionnel pour les appareils, une bibliothèque web, des liens de partage en lecture seule et des espaces de travail d\'équipe.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**Selon le fabricant, la capture, la transcription et le stockage s\'exécutent sur votre ordinateur, et les données ne le quittent que si vous activez une fonction cloud optionnelle ou choisissez un fournisseur d\'IA externe ; PromptQuorum n\'a pas inspecté le trafic réseau et ne peut pas le confirmer.**',
          'La politique de confidentialité, en vigueur depuis le 29 octobre 2026, indique que DoodleNote peut enregistrer, transcrire, stocker, rechercher et résumer des réunions sur votre appareil sans compte, et que Sync ne téléverse pas l\'audio des réunions. Selon la politique, le fabricant ne vend pas de données personnelles et n\'utilise pas le contenu des réunions pour la publicité.',
          'Si vous choisissez un fournisseur d\'IA externe, la politique indique que les titres de réunion, transcriptions, notes, étiquettes de locuteurs, questions et l\'historique pertinent de la conversation peuvent lui être envoyés, tandis que l\'audio des réunions n\'est pas envoyé pour générer les notes ; les modèles locaux et Ollama n\'exigent pas que DoodleNote reçoive ce contenu. Si vous activez Sync, notes, transcriptions et pièces jointes sont téléversées vers le service hébergé du fabricant, qui, selon la politique, recourt à des prestataires comme Vercel, Neon et Stripe. Toute personne disposant d\'un lien de partage public activé peut ouvrir le contenu partagé jusqu\'à son expiration ou sa révocation.',
          'Selon le fabricant, le code est public sous licence MIT, de sorte que le flux de données peut être audité, et les vulnérabilités se signalent par un processus GitHub privé. Les conditions d\'utilisation du fabricant vous confient la responsabilité du consentement à l\'enregistrement. PromptQuorum n\'a rien audité de tout cela.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        content: [
          '**DoodleNote convient à ceux qui veulent des notes de réunion sans bot et acceptent une application jeune qui évolue vite.**',
        ],
        items: [
          'Les utilisateurs de Mac Apple Silicon qui enchaînent les appels et veulent garder transcriptions et résumés sur leur propre ordinateur, comme le décrit le fabricant.',
          'Les utilisateurs de Mac qui veulent aussi dicter dans n\'importe quelle application, ce que Bark ajoute à la même installation.',
          'Les lecteurs qui veulent choisir entre un modèle de notes local et leur propre compte API.',
          'Ceux qui préfèrent un projet dont le code et la licence sont publics.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce qui n\'a pas pu être vérifié',
        content: [
          '**DoodleNote convient mal dans certaines situations, et plusieurs points restent non vérifiés.**',
        ],
        items: [
          'Ne convient pas : les utilisateurs de Mac Intel ; la version ne liste que des builds Apple Silicon.',
          'Ne convient pas : les utilisateurs de Linux, aucun build Linux n\'étant listé.',
          'Ne convient pas : qui a besoin aujourd\'hui d\'une application iPhone ; le README la donne comme en développement.',
          'Ne convient pas : qui exige un installateur Windows signé ; le fabricant qualifie le build Windows de bêta non signée.',
          'Non vérifié : la précision de la transcription, les étiquettes de locuteurs, la qualité de la dictée, la vitesse et la qualité des notes d\'un modèle. PromptQuorum n\'a pas exécuté l\'application.',
          'Non vérifié : les déclarations du fabricant selon lesquelles l\'audio reste sur votre ordinateur et Sync ne téléverse aucun enregistrement ; PromptQuorum n\'a pas inspecté le trafic réseau.',
          'Non vérifié : la quantité de mémoire qu\'exige un modèle local donné et les modèles locaux proposés à votre appareil.',
          'Non vérifié : le pays où l\'entreprise est établie. La politique de confidentialité et les conditions nomment Onyx Dev Labs mais aucune adresse, et PromptQuorum n\'a trouvé aucunes mentions légales.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote face aux alternatives',
        itemHeadings: true,
        content: [
          '**DoodleNote recoupe les outils de notes de réunion et les applications de dictée ; PromptQuorum ne l\'a pas comparé à eux en conditions réelles.** Les outils ci-dessous figurent dans l\'annuaire et sont décrits d\'après leurs propres tests.',
        ],
        columns: ['Outil', 'Noté dans les sources'],
        rows: [
          { 'Outil': 'DoodleNote', 'Noté dans les sources': 'MIT ; Mac/Windows bêta ; notes de réunion et dictée' },
          { 'Outil': '[Minutes](/fr/power-local-llm/minutes-review)', 'Noté dans les sources': 'MIT ; Mac/Windows/Linux ; mémoire Markdown pour agents' },
          { 'Outil': '[Anarlog](/fr/power-local-llm/anarlog-review)', 'Noté dans les sources': 'MIT ; Mac/Windows/Linux ; bloc-notes sans bot' },
          { 'Outil': '[Meetily](/fr/power-local-llm/meetily-review)', 'Noté dans les sources': 'MIT ; Mac/Windows ; notes de réunion' },
          { 'Outil': '[Amical](/fr/power-local-llm/amical-review)', 'Noté dans les sources': 'MIT ; Mac/Windows ; dictée' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Faut-il un compte pour utiliser DoodleNote ?',
            a: 'Selon le fabricant, l\'application locale n\'exige aucun compte DoodleNote. Un compte est nécessaire pour le service optionnel Sync, et un fournisseur d\'IA externe exige son propre compte API. Le site demande une adresse e-mail avant le téléchargement.',
          },
          {
            q: 'DoodleNote transcrit-il sur mon ordinateur ou dans le cloud ?',
            a: 'Selon le fabricant, la transcription s\'exécute sur votre ordinateur : avec un moteur Swift sur Apple Silicon et un moteur vocal local fourni sous Windows. L\'installation télécharge les modèles vocaux. PromptQuorum n\'a pas testé la précision ni mesuré la vitesse.',
          },
          {
            q: 'Quelle IA rédige les notes ?',
            a: 'Vous choisissez dans les réglages. Selon le fabricant, un modèle local téléchargé (la politique de confidentialité cite Qwen, Llama et Gemma, ainsi qu\'Ollama sur localhost) garde le contenu sur votre ordinateur, tandis qu\'un fournisseur externe avec votre propre clé API (Anthropic, OpenAI, xAI ou Google Gemini d\'après la politique) reçoit le contenu de la requête. PromptQuorum n\'a testé aucun modèle.',
          },
          {
            q: 'DoodleNote est-il gratuit ?',
            a: 'Selon le fabricant, l\'application locale est gratuite, n\'exige aucun compte et n\'a aucune limite de réunions, et le Sync hébergé optionnel coûte 10 dollars américains par utilisateur et par mois. Le code est sous licence MIT, tandis que le nom et la mascotte sont des marques réservées. Selon le README, les modèles locaux et les bibliothèques conservent leurs propres licences. Un fournisseur d\'IA externe est facturé par ce fournisseur. PromptQuorum a lu la page des tarifs et le README pour cela.',
          },
          {
            q: 'Sur quelles plateformes DoodleNote fonctionne-t-il ?',
            a: 'Selon le fabricant, macOS sur Apple Silicon (macOS 14 ou ultérieur) est pris en charge et Windows 10 et 11 (64 bits) est une bêta avec un installateur non signé. Le README indique une application iPhone en développement et la dictée Bark réservée au Mac. PromptQuorum n\'a pas exécuté les installateurs.',
          },
          {
            q: 'Qu\'est-ce que Bark ?',
            a: 'Selon le fabricant, Bark est une fonction de dictée incluse pour les Mac Apple Silicon : vous appuyez sur un raccourci, vous parlez, et vos mots sont saisis dans l\'application utilisée. Le fabricant indique que la parole est reconnue sur le Mac, que l\'audio n\'est pas conservé et que Bark reste désactivé tant que vous ne l\'activez pas dans les réglages. PromptQuorum ne l\'a pas testé.',
          },
          {
            q: 'Qu\'est-ce qui quitte mon ordinateur si j\'active Sync ?',
            a: 'Selon la politique de confidentialité, Sync téléverse le contenu de réunion que vous choisissez, comme titres, notes, transcriptions, étiquettes de locuteurs, dossiers et pièces jointes, mais pas l\'audio des enregistrements. Les liens de partage peuvent être ouverts par toute personne qui les possède jusqu\'à leur expiration ou leur révocation. PromptQuorum n\'a pas inspecté le trafic.',
          },
          {
            q: 'Dois-je prévenir les personnes que je les enregistre ?',
            a: 'Cela dépend de l\'endroit où vous et les autres participants vous trouvez, et de nombreux endroits exigent un consentement pour enregistrer un appel. Les conditions d\'utilisation du fabricant précisent que vous êtes responsable de tout consentement requis. Vérifiez les règles qui s\'appliquent à vous ; ceci n\'est pas un avis juridique.',
          },
          {
            q: 'Un assistant d\'IA peut-il lire mes notes ?',
            a: 'Selon le fabricant, un serveur MCP local optionnel en lecture seule permet aux assistants compatibles de chercher dans vos notes et transcriptions, et une option hébergée lit la copie Sync. Le fabricant ajoute que l\'assistant connecté peut envoyer ce qu\'il lit à son propre fournisseur. PromptQuorum n\'a testé aucun client.',
          },
          {
            q: 'Où se trouve le code source et à quelle fréquence est-il mis à jour ?',
            a: 'Le code source est public sous licence MIT dans le [dépôt GitHub](https://github.com/Onyx-Dev-Labs/doodle-note). La version 1.0.2 est sortie le 21 décembre 2026, et le journal des modifications liste la 1.0.0 le 9 novembre, la 1.0.1 le 12 novembre et la 1.0.2 le 21 décembre 2026. Avec des versions aussi fréquentes, les fonctions décrites ici peuvent déjà avoir changé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**DoodleNote mérite un coup d\'œil si vous voulez des notes de réunion sans bot sur un Mac Apple Silicon, avec le choix d\'un modèle de notes local ou de votre propre compte API.**',
          'Sur le papier, il couvre beaucoup et est développé activement : la version 1.0.2 est sortie le 21 décembre 2026, et selon le fabricant l\'audio reste sur votre ordinateur, Sync et les fournisseurs externes étant des exceptions optionnelles. Le code et la licence sont publics.',
          'Les compromis sont réels aussi : le dépôt a été créé en juillet 2026, Windows est une bêta non signée, les Mac Intel et Linux ne sont pas couverts, l\'application iPhone n\'est pas publiée, aucune adresse d\'entreprise ni mentions légales n\'ont été trouvées, et PromptQuorum n\'a rien testé. Essayez-le sur un court enregistrement fait avec consentement avant de vous y fier.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site DoodleNote](https://www.doodlenote.ai) — fonctionnalités, plateformes et téléchargements, lu le 24 décembre 2026.',
          '[Page des tarifs](https://www.doodlenote.ai/pricing) — déclarations du fabricant sur l\'offre et la licence, lu le 24 décembre 2026.',
          '[Politique de confidentialité](https://www.doodlenote.ai/privacy) — déclarations du fabricant sur les données (en vigueur depuis le 29 octobre 2026), lu le 24 décembre 2026.',
          '[Conditions d\'utilisation](https://www.doodlenote.ai/terms) — licence, facturation et responsabilité de l\'enregistrement, lu le 24 décembre 2026.',
          '[Journal des modifications](https://www.doodlenote.ai/changelog) — notes de version jusqu\'à la 1.0.2, lu le 24 décembre 2026.',
          '[Aide et guides](https://www.doodlenote.ai/help) — installation, modèle de notes, ce qui reste en local et accès d\'agent, lu le 24 décembre 2026.',
          '[Dépôt GitHub](https://github.com/Onyx-Dev-Labs/doodle-note) — licence, README et politique de sécurité, lu le 24 décembre 2026.',
          '[Versions GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — dates de version et fichiers macOS, lu le 24 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — synthèse vocale, reconnaissance vocale et agents vocaux côte à côte.',
          '[Test de Minutes](/fr/power-local-llm/minutes-review) — mémoire des réunions et de la dictée sous forme de fichiers Markdown.',
          '[Test d\'Anarlog](/fr/power-local-llm/anarlog-review) — un bloc-notes de réunion open source sans bot.',
          '[Test de Meetily](/fr/power-local-llm/meetily-review) — un outil de notes de réunion open source pour Mac et Windows.',
          '[Test d\'Amical](/fr/power-local-llm/amical-review) — dictée open source pour Mac et Windows.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) — le catalogue complet des outils d\'IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-es.webp',
    title: 'Reseña de DoodleNote: notas de reuniones locales y dictado Bark para Mac y Windows',
    seoTitle: 'Reseña de DoodleNote: notas de reuniones locales y dictado',
    intro:
      'DoodleNote 1.0.2 es una aplicación de escritorio de Onyx Dev Labs con licencia MIT que graba reuniones desde tu propio equipo, las transcribe en el dispositivo y convierte la transcripción y tus apuntes en un resumen. Según el fabricante, la aplicación local no necesita cuenta y no limita las reuniones; las notas salen de un modelo local descargado o de una clave de API que tú aportas, y el servicio opcional Sync cuesta 10 dólares estadounidenses por usuario al mes. Una función de dictado llamada Bark escribe en cualquier aplicación del Mac. Esta reseña se basa en el sitio web oficial, la política de privacidad, los términos y el repositorio de GitHub con sus versiones, leídos el 24 de diciembre de 2026. PromptQuorum no ha probado la aplicación en la práctica.',
    metaDescription:
      'DoodleNote: app MIT con transcripción en el dispositivo; notas con modelo local o clave de API. Sync a 10 dólares al mes según el fabricante. Sin probar.',
    twitterDescription:
      'DoodleNote: app de notas de reuniones con licencia MIT para Mac y Windows, con transcripción en el dispositivo, notas por modelo local o clave propia y dictado Bark. Según el fabricante; sin probar.',
    audience:
      'Personas con muchas llamadas que quieren notas sin bot de reuniones, usuarios de Mac que quieren dictar en cualquier aplicación y lectores que prefieren una app con código público cuyas notas puede redactar un modelo local',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de DoodleNote',
    targetKeywords: [
      'reseña de DoodleNote',
      'app de notas de reuniones local',
      'transcripción de reuniones sin bot',
      'notas de reuniones en el dispositivo Mac',
      'asistente de notas de reuniones de código abierto',
      'dictado Bark Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote es una aplicación de escritorio con licencia MIT que graba reuniones, las transcribe en el dispositivo y redacta notas con un modelo local o tu propia clave de API.** Según el fabricante (leído el 24 de diciembre de 2026), la aplicación local no necesita cuenta; Sync es opcional y cuesta 10 dólares estadounidenses por usuario al mes. PromptQuorum no la ha probado.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es DoodleNote y para quién es?',
        answer:
          'DoodleNote es una aplicación de notas de reuniones que Onyx Dev Labs desarrolla de forma abierta en GitHub. Sirve a quienes quieren grabar llamadas sin un bot en la reunión, conservar las transcripciones en su propio equipo y que las notas las redacte un modelo local, como lo describe el fabricante, o su propia cuenta de API.',
        bullets: [
          'Licencia MIT; macOS (Apple Silicon, macOS 14 o posterior) es la plataforma compatible y Windows 10 y 11 es una beta con instalador sin firmar; una app para iPhone figura como en desarrollo.',
          'La captura se hace desde tu lado de la llamada, sin que se una ningún bot; según el fabricante, el audio se transcribe en tu equipo y Sync no sube las grabaciones.',
          'Las notas pueden salir de un modelo local descargado o de un proveedor externo con tu propia clave de API; en el segundo caso, el contenido de la transcripción va a ese proveedor.',
          'Bark, el dictado integrado para Mac con Apple Silicon, escribe el texto hablado en cualquier aplicación; según el fabricante, la voz se reconoce en el Mac y el audio no se conserva.',
          'La versión 1.0.2 salió el 21 de diciembre de 2026, el mismo día que el último cambio de código en la rama principal (última actualización upstream, sin aviso de abandono).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Resumen', anchor: 'overview' },
      { label: 'Cómo conseguirla', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no se pudo verificar', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Según el fabricante, DoodleNote es una aplicación de escritorio «local primero» que graba reuniones sin bot, las transcribe en tu equipo y redacta notas con un modelo local descargado o una clave de API que tú aportas.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en un cuaderno que escucha desde tu lado de la llamada: pulsas grabar, anotas unas líneas y la app une tus apuntes con una transcripción hecha en el dispositivo en un resumen con decisiones y próximos pasos. Dónde se redacta el resumen lo eliges tú: en tu equipo con un modelo local o en un proveedor externo con tu propia clave.',
          },
        ],
        items: [
          'Descarga el instalador del sitio oficial: un DMG para Mac con Apple Silicon (macOS 14 o posterior) o un instalador beta para Windows 10 y 11.',
          'La captura y la transcripción se ejecutan en tu equipo, según el fabricante; la app local no necesita cuenta de DoodleNote y, según el fabricante, no limita las reuniones.',
          'Elige un modelo de notas en Ajustes: un modelo local descargado o un proveedor externo con tu propia clave de API, en cuyo caso el contenido de tu solicitud va a ese proveedor.',
          'Sync, los enlaces para compartir, los espacios de trabajo y el acceso de agentes alojado son opcionales; el fabricante fija Sync en 10 dólares estadounidenses por usuario al mes y dice que sube el contenido de las reuniones pero no el audio de las grabaciones.',
          'PromptQuorum no ha probado la app, así que la precisión de la transcripción, la calidad de las notas y las afirmaciones sobre datos no están verificadas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grabar a otras personas puede requerir su consentimiento, según dónde estén ellas y tú. Los términos del fabricante dicen que eres responsable de obtener cualquier consentimiento necesario para grabar, transcribir, almacenar o compartir una conversación. Comprueba las normas que te afectan antes de grabar una llamada. Esto no es asesoramiento jurídico.',
          },
          {
            type: 'note',
            text: 'Según la política de privacidad del fabricante, una reunión solo sale de tu dispositivo cuando activas una función opcional en la nube o diriges la app a un proveedor de IA externo; con un proveedor externo pueden enviarse títulos de reunión, transcripciones, notas, etiquetas de hablantes y tus preguntas. PromptQuorum no inspeccionó el tráfico de red, por lo que no puede confirmar estas afirmaciones más allá de lo que escribe el fabricante.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Resumen',
        content: [
          '**DoodleNote es una app de notas de reuniones con licencia MIT que graba el micrófono y el otro lado de una llamada, transcribe en el dispositivo y redacta notas, para macOS y en beta para Windows.**',
          'Se desarrolla de forma abierta en [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note) y la crea Onyx Dev Labs, a la que la política de privacidad nombra como operadora. El repositorio se creó en julio de 2026, la versión 1.0.2 salió el 21 de diciembre de 2026 y la rama principal cambió ese mismo día, así que la última actualización upstream es el 21 de diciembre de 2026 y no se aplica ningún aviso de proyecto abandonado. PromptQuorum no encontró en las páginas del fabricante dirección de empresa, aviso legal ni ley aplicable, por lo que no puede decir en qué país tiene su sede la empresa.',
          'Según el README y el sitio web, DoodleNote combina tus apuntes con la transcripción en un resumen con decisiones, tareas y responsables, mantiene etiquetas de hablantes editables y marcas de tiempo, y permite hacer preguntas sobre varias reuniones. Añade carpetas, búsqueda, plantillas de notas, avisos de calendario para Microsoft 365 y Google Calendar y un servidor MCP opcional de solo lectura para herramientas de IA compatibles. Incluye Bark, una función de dictado para Mac con Apple Silicon.',
          'PromptQuorum no ha ejecutado la app y no ha comprobado la precisión de la transcripción, las etiquetas de hablantes, la calidad del dictado ni la calidad de las notas de ningún modelo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirla',
        content: [
          '**Descargas el instalador del sitio oficial, que pide antes una dirección de correo; la página de versiones de GitHub también lista el DMG y el ZIP de macOS.**',
          'La versión v1.0.2 en GitHub lista un DMG y un ZIP para Mac con Apple Silicon. El sitio ofrece una descarga para macOS y una beta para Windows. Según la política de privacidad, al solicitar una descarga se guardan el correo, la plataforma y tu elección sobre los correos de marketing. Según el registro de cambios del fabricante, la app se actualiza sola.',
        ],
        columns: ['Plataforma', 'Paquete'],
        rows: [
          { 'Plataforma': 'macOS (Apple Silicon)', 'Paquete': 'DMG del sitio o de la versión de GitHub' },
          { 'Plataforma': 'Windows 10 / 11 (x64)', 'Paquete': 'Instalador, beta, sin firmar' },
          { 'Plataforma': 'iPhone / iPad', 'Paquete': 'En desarrollo, sin versión' },
          { 'Plataforma': '[Código fuente](https://github.com/Onyx-Dev-Labs/doodle-note)', 'Paquete': 'MIT; compilar con pnpm' },
        ],
        note: 'Descárgala del [sitio oficial](https://www.doodlenote.ai); la [página de versiones de GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest) lista los archivos de macOS. PromptQuorum no ejecutó los instaladores. Según la guía de instalación, el instalador de Windows no está firmado, por lo que SmartScreen avisa antes de instalar; comprueba que proviene de la página de descarga oficial.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**DoodleNote necesita un Mac con Apple Silicon y macOS 14 o posterior, o un PC con Windows 10 u 11 de 64 bits; las fuentes leídas no publican un mínimo de memoria ni de GPU.**',
          'La lista procede de la guía de instalación y del README. Los modelos de voz y los modelos de notas locales se descargan en la app, y los modelos que se ofrecen dependen de tu dispositivo. PromptQuorum no midió el uso de memoria, la velocidad ni el espacio en disco.',
        ],
        columns: ['Elemento', 'Cifra indicada'],
        rows: [
          { 'Elemento': 'macOS', 'Cifra indicada': 'Apple Silicon, macOS 14 o posterior' },
          { 'Elemento': 'Windows', 'Cifra indicada': 'Windows 10 u 11 de 64 bits, beta' },
          { 'Elemento': 'Dictado Bark', 'Cifra indicada': 'Solo macOS, Apple Silicon' },
          { 'Elemento': 'Modelo de notas', 'Cifra indicada': 'Modelo local o clave de API propia' },
          { 'Elemento': 'Memoria y GPU', 'Cifra indicada': 'No publicado' },
        ],
        note: 'La guía de instalación indica mantener una conexión a internet para el instalador y las primeras descargas de modelos, y revisar el espacio libre en disco si la instalación falla. Si la generación local es lenta, sugiere cerrar las apps que consumen mucha memoria y elegir un modelo compatible más pequeño cuando se ofrezca.',
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**DoodleNote es ante todo un grabador y redactor de notas; el dictado Bark, las preguntas a las notas y el acceso de agentes lo rodean.** Todos los puntos siguientes son afirmaciones del fabricante tomadas del README, el sitio web y las guías de ayuda.',
        ],
        items: [
          'Captura: graba tu micrófono y el audio del sistema del otro lado en Mac y Windows, sin bot en la llamada y con avisos basados en el calendario para empezar y parar.',
          'Transcripción: se ejecuta en tu equipo; en Apple Silicon con un motor Swift basado en FluidAudio, en Windows con un motor de voz local incluido cuyo modelo se verifica con una suma de comprobación fija, según el registro de cambios.',
          'Notas: tus apuntes y la transcripción se convierten en un resumen con decisiones, tareas y responsables; las etiquetas de hablantes editables y las marcas de tiempo siguen disponibles, junto con plantillas, carpetas y búsqueda de texto completo.',
          'Preguntas: pregunta sobre una reunión o sobre varias y recibe una respuesta con citas.',
          'Modelo de notas: un modelo local descargado o un proveedor externo con tu propia cuenta de API; la política de privacidad nombra Qwen, Llama y Gemma como modelos locales, Ollama en localhost y Anthropic, OpenAI, xAI y Google Gemini como proveedores.',
          'Bark: en Mac con Apple Silicon, un atajo inicia un dictado que escribe en la app que estás usando; está desactivado hasta que lo activas, con un modo opcional «solo mi voz», limpieza de texto ligera o completa y un diccionario personal.',
          'Agentes: un servidor MCP local opcional de solo lectura permite a herramientas de IA compatibles buscar en tus notas y transcripciones; una opción MCP alojada lee la copia de Sync.',
          'Sync y compartir: Sync de pago opcional para dispositivos, una biblioteca web, enlaces para compartir de solo lectura y espacios de trabajo de equipo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**Según el fabricante, la captura, la transcripción y el almacenamiento se ejecutan en tu equipo, y los datos solo salen de él cuando activas una función opcional en la nube o eliges un proveedor de IA externo; PromptQuorum no inspeccionó el tráfico de red y no puede confirmarlo.**',
          'La política de privacidad, vigente desde el 29 de octubre de 2026, dice que DoodleNote puede grabar, transcribir, almacenar, buscar y resumir reuniones en tu dispositivo sin cuenta, y que Sync no sube el audio de las reuniones. Según la política, el fabricante no vende información personal ni usa el contenido de las reuniones para publicidad.',
          'Si eliges un proveedor de IA externo, la política dice que pueden enviársele títulos de reunión, transcripciones, notas, etiquetas de hablantes, preguntas y el historial de conversación relevante, mientras que el audio de las reuniones no se envía para generar notas; los modelos locales y Ollama no requieren que DoodleNote reciba ese contenido. Si activas Sync, las notas, transcripciones y archivos adjuntos se suben al servicio alojado del fabricante, que según la política usa proveedores como Vercel, Neon y Stripe. Quien tenga un enlace público activo puede abrir el contenido compartido hasta que caduque o se revoque.',
          'Según el fabricante, el código es público con licencia MIT, de modo que el flujo de datos puede auditarse, y las vulnerabilidades se notifican por un proceso privado de GitHub. Los términos del fabricante te atribuyen la responsabilidad del consentimiento para grabar. PromptQuorum no ha auditado nada de esto.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        content: [
          '**DoodleNote encaja con quienes quieren notas de reuniones sin bot y se sienten cómodos con una app joven que cambia rápido.**',
        ],
        items: [
          'Personas con un Mac con Apple Silicon que hacen muchas llamadas y quieren conservar transcripciones y resúmenes en su propio equipo, como lo describe el fabricante.',
          'Usuarios de Mac que además quieren dictar en cualquier aplicación, algo que Bark añade en la misma instalación.',
          'Lectores que quieren elegir entre un modelo de notas local y su propia cuenta de API.',
          'Usuarios que prefieren un proyecto con código y licencia públicos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no se pudo verificar',
        content: [
          '**DoodleNote encaja mal en algunas situaciones y varios detalles siguen sin verificar.**',
        ],
        items: [
          'No encaja: usuarios de Mac con Intel; la versión solo lista compilaciones para Apple Silicon.',
          'No encaja: usuarios de Linux, ya que no figura ninguna compilación para Linux.',
          'No encaja: quien necesite hoy una app para iPhone; el README la lista como en desarrollo.',
          'No encaja: quien necesite un instalador de Windows firmado; el fabricante llama a la versión de Windows una beta sin firmar.',
          'Sin verificar: la precisión de la transcripción, las etiquetas de hablantes, la calidad del dictado, la velocidad y la calidad de las notas de cualquier modelo. PromptQuorum no ha ejecutado la app.',
          'Sin verificar: las afirmaciones del fabricante de que el audio se queda en tu equipo y de que Sync no sube grabaciones; PromptQuorum no inspeccionó el tráfico de red.',
          'Sin verificar: cuánta memoria necesita un modelo local concreto y qué modelos locales se ofrecen a tu dispositivo.',
          'Sin verificar: en qué país tiene su sede la empresa. La política de privacidad y los términos nombran a Onyx Dev Labs pero ninguna dirección, y PromptQuorum no encontró aviso legal.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote frente a las alternativas',
        itemHeadings: true,
        content: [
          '**DoodleNote se solapa con las herramientas de notas de reuniones y las apps de dictado; PromptQuorum no lo ha comparado con ellas en la práctica.** Las herramientas siguientes están en el directorio y se describen a partir de sus propias reseñas.',
        ],
        columns: ['Herramienta', 'Indicado en las fuentes'],
        rows: [
          { 'Herramienta': 'DoodleNote', 'Indicado en las fuentes': 'MIT; Mac/Windows beta; notas de reuniones y dictado' },
          { 'Herramienta': '[Minutes](/es/power-local-llm/minutes-review)', 'Indicado en las fuentes': 'MIT; Mac/Windows/Linux; memoria Markdown para agentes' },
          { 'Herramienta': '[Anarlog](/es/power-local-llm/anarlog-review)', 'Indicado en las fuentes': 'MIT; Mac/Windows/Linux; bloc de notas sin bot' },
          { 'Herramienta': '[Meetily](/es/power-local-llm/meetily-review)', 'Indicado en las fuentes': 'MIT; Mac/Windows; notas de reuniones' },
          { 'Herramienta': '[Amical](/es/power-local-llm/amical-review)', 'Indicado en las fuentes': 'MIT; Mac/Windows; dictado' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: '¿Necesito una cuenta para usar DoodleNote?',
            a: 'Según el fabricante, la app local no necesita cuenta de DoodleNote. Hace falta una cuenta para el servicio opcional Sync, y un proveedor de IA externo requiere su propia cuenta de API. El sitio web pide una dirección de correo antes de la descarga.',
          },
          {
            q: '¿DoodleNote transcribe en mi equipo o en la nube?',
            a: 'Según el fabricante, la transcripción se ejecuta en tu equipo: con un motor Swift en Apple Silicon y un motor de voz local incluido en Windows. La instalación descarga los modelos de voz. PromptQuorum no probó la precisión ni midió la velocidad.',
          },
          {
            q: '¿Qué IA redacta las notas?',
            a: 'Lo eliges en Ajustes. Según el fabricante, un modelo local descargado (la política de privacidad nombra Qwen, Llama y Gemma, y Ollama en localhost) mantiene el contenido en tu equipo, mientras que un proveedor externo con tu propia clave de API (Anthropic, OpenAI, xAI o Google Gemini según la política) recibe el contenido de la solicitud. PromptQuorum no probó ningún modelo.',
          },
          {
            q: '¿Es gratis DoodleNote?',
            a: 'Según el fabricante, la app local es gratuita, no necesita cuenta y no limita las reuniones, y el Sync alojado opcional cuesta 10 dólares estadounidenses por usuario al mes. El código tiene licencia MIT, mientras que el nombre y la mascota son marcas reservadas. Según el README, los modelos locales y las bibliotecas conservan sus propias licencias. Un proveedor de IA externo lo factura ese proveedor. PromptQuorum leyó la página de precios y el README para esto.',
          },
          {
            q: '¿En qué plataformas funciona DoodleNote?',
            a: 'Según el fabricante, macOS en Apple Silicon (macOS 14 o posterior) es compatible y Windows 10 y 11 (64 bits) es una beta con instalador sin firmar. El README lista una app para iPhone como en desarrollo y el dictado Bark como exclusivo del Mac. PromptQuorum no ejecutó los instaladores.',
          },
          {
            q: '¿Qué es Bark?',
            a: 'Según el fabricante, Bark es una función de dictado incluida para Mac con Apple Silicon: pulsas un atajo, hablas y tus palabras se escriben en la app que usas. El fabricante dice que la voz se reconoce en el Mac, que el audio no se conserva y que Bark permanece apagado hasta que lo activas en Ajustes. PromptQuorum no lo probó.',
          },
          {
            q: '¿Qué sale de mi equipo si activo Sync?',
            a: 'Según la política de privacidad, Sync sube el contenido de reunión que elijas, como títulos, notas, transcripciones, etiquetas de hablantes, carpetas y archivos adjuntos, pero no el audio de las grabaciones. Los enlaces para compartir pueden abrirlos quienes los tengan hasta que caduquen o se revoquen. PromptQuorum no inspeccionó el tráfico.',
          },
          {
            q: '¿Tengo que avisar a las personas de que las grabo?',
            a: 'Depende de dónde estéis tú y los demás participantes, y muchos lugares exigen consentimiento para grabar una llamada. Los términos del fabricante dicen que eres responsable de cualquier consentimiento necesario. Comprueba las normas que te afectan; esto no es asesoramiento jurídico.',
          },
          {
            q: '¿Puede un asistente de IA leer mis notas?',
            a: 'Según el fabricante, un servidor MCP local opcional de solo lectura permite a asistentes compatibles buscar en tus notas y transcripciones, y una opción alojada lee la copia de Sync. El fabricante añade que el asistente que conectes puede enviar lo que lee a su propio proveedor. PromptQuorum no probó ningún cliente.',
          },
          {
            q: '¿Dónde está el código fuente y con qué frecuencia se actualiza?',
            a: 'El código fuente es público con licencia MIT en el [repositorio de GitHub](https://github.com/Onyx-Dev-Labs/doodle-note). La versión 1.0.2 salió el 21 de diciembre de 2026, y el registro de cambios lista la 1.0.0 el 9 de noviembre, la 1.0.1 el 12 de noviembre y la 1.0.2 el 21 de diciembre de 2026. Con versiones tan frecuentes, las funciones descritas aquí pueden haber cambiado ya.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**DoodleNote merece una mirada si quieres notas de reuniones sin bot en un Mac con Apple Silicon, con la opción de un modelo de notas local o tu propia cuenta de API.**',
          'Sobre el papel cubre mucho y se desarrolla activamente: la versión 1.0.2 salió el 21 de diciembre de 2026 y, según el fabricante, el audio se queda en tu equipo, con Sync y los proveedores externos como excepciones opcionales. El código y la licencia son públicos.',
          'Las contrapartidas también son reales: el repositorio se creó en julio de 2026, Windows es una beta sin firmar, los Mac con Intel y Linux no están cubiertos, la app para iPhone no se ha publicado, no se encontró dirección de empresa ni aviso legal, y PromptQuorum no ha probado nada. Pruébala con una grabación corta y con consentimiento antes de confiar en ella.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de DoodleNote](https://www.doodlenote.ai) — funciones, plataformas y descargas, leído el 24 de diciembre de 2026.',
          '[Página de precios](https://www.doodlenote.ai/pricing) — afirmaciones del fabricante sobre plan y licencia, leído el 24 de diciembre de 2026.',
          '[Política de privacidad](https://www.doodlenote.ai/privacy) — afirmaciones del fabricante sobre datos (vigente desde el 29 de octubre de 2026), leído el 24 de diciembre de 2026.',
          '[Términos del servicio](https://www.doodlenote.ai/terms) — licencia, facturación y responsabilidad de la grabación, leído el 24 de diciembre de 2026.',
          '[Registro de cambios](https://www.doodlenote.ai/changelog) — notas de versión hasta la 1.0.2, leído el 24 de diciembre de 2026.',
          '[Ayuda y guías](https://www.doodlenote.ai/help) — instalación, modelo de notas, qué se queda en local y acceso de agentes, leído el 24 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/Onyx-Dev-Labs/doodle-note) — licencia, README y política de seguridad, leído el 24 de diciembre de 2026.',
          '[Versiones de GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — fechas de versión y archivos de macOS, leído el 24 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — texto a voz, voz a texto y agentes de voz lado a lado.',
          '[Reseña de Minutes](/es/power-local-llm/minutes-review) — memoria de reuniones y dictado guardada como archivos Markdown.',
          '[Reseña de Anarlog](/es/power-local-llm/anarlog-review) — un bloc de notas de reuniones de código abierto sin bot.',
          '[Reseña de Meetily](/es/power-local-llm/meetily-review) — un asistente de notas de reuniones de código abierto para Mac y Windows.',
          '[Reseña de Amical](/es/power-local-llm/amical-review) — dictado de código abierto para Mac y Windows.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-pt.webp',
    title: 'Análise do DoodleNote: notas de reuniões locais e ditado Bark para Mac e Windows',
    seoTitle: 'Análise do DoodleNote: notas de reuniões locais e ditado',
    intro:
      'O DoodleNote 1.0.2 é um aplicativo de desktop da Onyx Dev Labs com licença MIT que grava reuniões no seu próprio computador, transcreve no dispositivo e transforma a transcrição e as suas anotações em um resumo. Segundo o fabricante, o aplicativo local não exige conta e não limita reuniões; as notas vêm de um modelo local baixado ou de uma chave de API que você fornece, e o serviço opcional Sync custa 10 dólares americanos por usuário por mês. Uma função de ditado chamada Bark digita em qualquer aplicativo do Mac. Esta análise se baseia no site oficial, na política de privacidade, nos termos e no repositório do GitHub com suas versões, lidos em 24 de dezembro de 2026. A PromptQuorum não testou o aplicativo na prática.',
    metaDescription:
      'DoodleNote: app MIT com transcrição no dispositivo; notas por modelo local ou chave de API. Sync a 10 dólares por mês segundo o fabricante. Não testado.',
    twitterDescription:
      'DoodleNote: app de notas de reuniões com licença MIT para Mac e Windows, com transcrição no dispositivo, notas por modelo local ou chave própria e ditado Bark. Segundo o fabricante; não testado.',
    audience:
      'Pessoas com muitas chamadas que querem notas sem bot de reunião, usuários de Mac que querem ditar em qualquer aplicativo e leitores que preferem um app de código público cujas notas um modelo local pode escrever',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do DoodleNote',
    targetKeywords: [
      'análise do DoodleNote',
      'app de notas de reuniões local',
      'transcrição de reuniões sem bot',
      'notas de reuniões no dispositivo Mac',
      'assistente de notas de reuniões de código aberto',
      'ditado Bark Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**O DoodleNote é um aplicativo de desktop com licença MIT que grava reuniões, transcreve no dispositivo e escreve notas com um modelo local ou com a sua própria chave de API.** Segundo o fabricante (lido em 24 de dezembro de 2026), o aplicativo local não exige conta; o Sync é opcional e custa 10 dólares americanos por usuário por mês. A PromptQuorum não o testou.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o DoodleNote e para quem ele serve?',
        answer:
          'O DoodleNote é um aplicativo de notas de reuniões desenvolvido abertamente no GitHub pela Onyx Dev Labs. Serve para quem quer gravar chamadas sem um bot na reunião, manter as transcrições no próprio computador e ter as notas escritas por um modelo local, como o fabricante descreve, ou pela própria conta de API.',
        bullets: [
          'Licença MIT; o macOS (Apple Silicon, macOS 14 ou posterior) é a plataforma compatível e o Windows 10 e 11 é uma beta com instalador não assinado; um app para iPhone consta como em desenvolvimento.',
          'A captura é feita do seu lado da chamada, sem que um bot entre; segundo o fabricante, o áudio é transcrito no seu computador e o Sync não envia as gravações.',
          'As notas podem vir de um modelo local baixado ou de um provedor externo com a sua própria chave de API; no segundo caso, o conteúdo da transcrição vai para esse provedor.',
          'O Bark, o ditado integrado para Macs com Apple Silicon, digita o texto falado em qualquer aplicativo; segundo o fabricante, a fala é reconhecida no Mac e o áudio não é guardado.',
          'A versão 1.0.2 foi lançada em 21 de dezembro de 2026, no mesmo dia da última alteração de código no ramo principal (última atualização upstream, sem aviso de abandono).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Visão geral', anchor: 'overview' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não pôde ser verificado', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Segundo o fabricante, o DoodleNote é um aplicativo de desktop «local primeiro» que grava reuniões sem bot, transcreve no seu computador e escreve notas com um modelo local baixado ou uma chave de API que você fornece.',
          },
          {
            type: 'plain-terms',
            text: 'Pense em um caderno que escuta do seu lado da chamada: você aperta gravar, anota algumas linhas e o app junta suas anotações com uma transcrição feita no dispositivo em um resumo com decisões e próximos passos. Onde o resumo é escrito é escolha sua: no seu computador com um modelo local ou em um provedor externo com a sua própria chave.',
          },
        ],
        items: [
          'Baixe o instalador no site oficial: um DMG para Macs com Apple Silicon (macOS 14 ou posterior) ou um instalador beta para Windows 10 e 11.',
          'A captura e a transcrição rodam no seu computador, segundo o fabricante; o aplicativo local não exige conta do DoodleNote e, segundo o fabricante, não limita reuniões.',
          'Escolha um modelo de notas nas Configurações: um modelo local baixado ou um provedor externo com a sua própria chave de API, caso em que o conteúdo da sua solicitação vai para esse provedor.',
          'Sync, links de compartilhamento, espaços de trabalho e acesso de agentes hospedado são opcionais; o fabricante cobra 10 dólares americanos por usuário por mês pelo Sync e diz que ele envia o conteúdo das reuniões, mas não o áudio das gravações.',
          'A PromptQuorum não testou o app, então a precisão da transcrição, a qualidade das notas e as afirmações sobre dados não foram verificadas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Gravar outras pessoas pode exigir o consentimento delas, dependendo de onde você e elas estão. Os termos do fabricante dizem que você é responsável por obter qualquer consentimento necessário para gravar, transcrever, armazenar ou compartilhar uma conversa. Verifique as regras que se aplicam a você antes de gravar uma chamada. Isto não é aconselhamento jurídico.',
          },
          {
            type: 'note',
            text: 'Segundo a política de privacidade do fabricante, uma reunião só sai do seu dispositivo quando você ativa um recurso opcional na nuvem ou aponta o app para um provedor de IA externo; com um provedor externo, títulos de reunião, transcrições, notas, rótulos de falantes e suas perguntas podem ser enviados a ele. A PromptQuorum não inspecionou o tráfego de rede e, por isso, não pode confirmar essas afirmações além do que o fabricante escreve.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Visão geral',
        content: [
          '**O DoodleNote é um app de notas de reuniões com licença MIT que grava o microfone e o outro lado de uma chamada, transcreve no dispositivo e redige notas, para macOS e em beta para Windows.**',
          'Desenvolvido abertamente em [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note), é feito pela Onyx Dev Labs, que a política de privacidade nomeia como operadora. O repositório foi criado em julho de 2026, a versão 1.0.2 foi lançada em 21 de dezembro de 2026 e o ramo principal mudou no mesmo dia; portanto, a última atualização upstream é 21 de dezembro de 2026 e nenhum aviso de projeto abandonado se aplica. A PromptQuorum não encontrou nas páginas do fabricante endereço da empresa, aviso legal nem lei aplicável e, por isso, não pode dizer em que país a empresa está sediada.',
          'Segundo o README e o site, o DoodleNote combina suas anotações com a transcrição em um resumo com decisões, tarefas e responsáveis, mantém rótulos de falantes editáveis e carimbos de tempo, e permite fazer perguntas sobre várias reuniões. Acrescenta pastas, busca, modelos de notas, avisos de agenda para Microsoft 365 e Google Agenda e um servidor MCP opcional somente leitura para ferramentas de IA compatíveis. O Bark, uma função de ditado para Macs com Apple Silicon, está incluído.',
          'A PromptQuorum não executou o app e não verificou a precisão da transcrição, os rótulos de falantes, a qualidade do ditado nem a qualidade das notas de qualquer modelo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Você baixa o instalador no site oficial, que pede antes um endereço de e-mail; a página de versões do GitHub também lista o DMG e o ZIP do macOS.**',
          'A versão v1.0.2 no GitHub lista um DMG e um ZIP para Macs com Apple Silicon. O site oferece um download para macOS e um download beta para Windows. Segundo a política de privacidade, ao solicitar um download são guardados o e-mail, a plataforma e a sua escolha sobre e-mails de marketing. Segundo o registro de alterações do fabricante, o app se atualiza sozinho.',
        ],
        columns: ['Plataforma', 'Pacote'],
        rows: [
          { 'Plataforma': 'macOS (Apple Silicon)', 'Pacote': 'DMG do site ou da versão do GitHub' },
          { 'Plataforma': 'Windows 10 / 11 (x64)', 'Pacote': 'Instalador, beta, não assinado' },
          { 'Plataforma': 'iPhone / iPad', 'Pacote': 'Em desenvolvimento, sem versão' },
          { 'Plataforma': '[Código-fonte](https://github.com/Onyx-Dev-Labs/doodle-note)', 'Pacote': 'MIT; compilar com pnpm' },
        ],
        note: 'Baixe no [site oficial](https://www.doodlenote.ai); a [página de versões do GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest) lista os arquivos do macOS. A PromptQuorum não executou os instaladores. Segundo o guia de instalação, o instalador do Windows não é assinado, por isso o SmartScreen avisa antes da instalação; confirme que ele veio da página de download oficial.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**O DoodleNote exige um Mac com Apple Silicon e macOS 14 ou posterior, ou um PC com Windows 10 ou 11 de 64 bits; as fontes lidas não publicam mínimo de memória nem de GPU.**',
          'A lista vem do guia de instalação e do README. Os modelos de fala e os modelos de notas locais são baixados no app, e os modelos oferecidos dependem do seu dispositivo. A PromptQuorum não mediu uso de memória, velocidade nem espaço em disco.',
        ],
        columns: ['Item', 'Valor informado'],
        rows: [
          { 'Item': 'macOS', 'Valor informado': 'Apple Silicon, macOS 14 ou posterior' },
          { 'Item': 'Windows', 'Valor informado': 'Windows 10 ou 11 de 64 bits, beta' },
          { 'Item': 'Ditado Bark', 'Valor informado': 'Só macOS, Apple Silicon' },
          { 'Item': 'Modelo de notas', 'Valor informado': 'Modelo local ou chave de API própria' },
          { 'Item': 'Memória e GPU', 'Valor informado': 'Não publicado' },
        ],
        note: 'O guia de instalação diz para manter uma conexão com a internet para o instalador e os primeiros downloads de modelos, e para verificar o espaço livre em disco se a configuração falhar. Se a geração local estiver lenta, sugere fechar apps que consomem muita memória e escolher um modelo compatível menor, quando houver.',
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O DoodleNote é primeiro um gravador e redator de notas; o ditado Bark, as perguntas às notas e o acesso de agentes ficam em volta.** Todos os itens abaixo são afirmações do fabricante tiradas do README, do site e dos guias de ajuda.',
        ],
        items: [
          'Captura: grava o seu microfone e o áudio do sistema do outro lado no Mac e no Windows, sem bot na chamada e com avisos baseados na agenda para iniciar e parar.',
          'Transcrição: roda no seu computador; no Apple Silicon por um motor Swift baseado no FluidAudio, no Windows por um motor de fala local empacotado cujo modelo é verificado contra uma soma de verificação fixa, segundo o registro de alterações.',
          'Notas: suas anotações e a transcrição viram um resumo com decisões, tarefas e responsáveis; rótulos de falantes editáveis e carimbos de tempo continuam disponíveis, com modelos, pastas e busca em texto completo.',
          'Perguntas: pergunte sobre uma reunião ou sobre várias e receba uma resposta com citações.',
          'Modelo de notas: um modelo local baixado ou um provedor externo com a sua própria conta de API; a política de privacidade cita Qwen, Llama e Gemma como modelos locais, o Ollama em localhost e Anthropic, OpenAI, xAI e Google Gemini como provedores.',
          'Bark: em Macs com Apple Silicon, um atalho inicia um ditado que digita no app que você está usando; fica desligado até você ativá-lo, com um modo opcional «só a minha voz», limpeza de texto leve ou completa e um dicionário pessoal.',
          'Agentes: um servidor MCP local opcional somente leitura permite que ferramentas de IA compatíveis pesquisem suas notas e transcrições; uma opção MCP hospedada lê a cópia do Sync.',
          'Sync e compartilhamento: Sync pago opcional para dispositivos, uma biblioteca web, links de compartilhamento somente leitura e espaços de trabalho de equipe.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**Segundo o fabricante, captura, transcrição e armazenamento rodam no seu computador, e os dados só saem dele quando você ativa um recurso opcional na nuvem ou escolhe um provedor de IA externo; a PromptQuorum não inspecionou o tráfego de rede e não pode confirmar isso.**',
          'A política de privacidade, em vigor desde 29 de outubro de 2026, diz que o DoodleNote pode gravar, transcrever, armazenar, pesquisar e resumir reuniões no seu dispositivo sem conta, e que o Sync não envia o áudio das reuniões. Segundo a política, o fabricante não vende informações pessoais nem usa o conteúdo das reuniões para publicidade.',
          'Se você escolher um provedor de IA externo, a política diz que títulos de reunião, transcrições, notas, rótulos de falantes, perguntas e o histórico relevante da conversa podem ser enviados a ele, enquanto o áudio das reuniões não é enviado para gerar notas; modelos locais e o Ollama não exigem que o DoodleNote receba esse conteúdo. Se você ativar o Sync, notas, transcrições e anexos são enviados ao serviço hospedado do fabricante, que, segundo a política, usa provedores como Vercel, Neon e Stripe. Quem tiver um link público de compartilhamento ativo pode abrir o conteúdo compartilhado até ele expirar ou ser revogado.',
          'Segundo o fabricante, o código é público sob licença MIT, de modo que o fluxo de dados pode ser auditado, e as vulnerabilidades são relatadas por um processo privado do GitHub. Os termos do fabricante colocam a responsabilidade pelo consentimento de gravação sobre você. A PromptQuorum não auditou nada disso.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        content: [
          '**O DoodleNote combina com quem quer notas de reuniões sem bot e se sente à vontade com um app jovem que muda rápido.**',
        ],
        items: [
          'Pessoas com Macs com Apple Silicon que fazem muitas chamadas e querem manter transcrições e resumos no próprio computador, como o fabricante descreve.',
          'Usuários de Mac que também querem ditar em qualquer aplicativo, algo que o Bark traz na mesma instalação.',
          'Leitores que querem escolher entre um modelo de notas local e a sua própria conta de API.',
          'Usuários que preferem um projeto com código e licença públicos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não pôde ser verificado',
        content: [
          '**O DoodleNote serve mal em algumas situações e vários detalhes continuam sem verificação.**',
        ],
        items: [
          'Não serve: usuários de Mac com Intel; a versão lista apenas builds para Apple Silicon.',
          'Não serve: usuários de Linux, pois nenhuma build para Linux está listada.',
          'Não serve: quem precisa hoje de um app para iPhone; o README o lista como em desenvolvimento.',
          'Não serve: quem precisa de um instalador do Windows assinado; o fabricante chama a build do Windows de beta não assinada.',
          'Não verificado: precisão da transcrição, rótulos de falantes, qualidade do ditado, velocidade e qualidade das notas de qualquer modelo. A PromptQuorum não executou o app.',
          'Não verificado: as afirmações do fabricante de que o áudio fica no seu computador e de que o Sync não envia gravações; a PromptQuorum não inspecionou o tráfego de rede.',
          'Não verificado: quanta memória um determinado modelo local exige e quais modelos locais são oferecidos ao seu dispositivo.',
          'Não verificado: em que país a empresa está sediada. A política de privacidade e os termos citam a Onyx Dev Labs, mas nenhum endereço, e a PromptQuorum não encontrou aviso legal.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote frente às alternativas',
        itemHeadings: true,
        content: [
          '**O DoodleNote se sobrepõe a ferramentas de notas de reuniões e apps de ditado; a PromptQuorum não o comparou com elas na prática.** As ferramentas abaixo estão no diretório e são descritas a partir de suas próprias análises.',
        ],
        columns: ['Ferramenta', 'Citado nas fontes'],
        rows: [
          { 'Ferramenta': 'DoodleNote', 'Citado nas fontes': 'MIT; Mac/Windows beta; notas de reuniões e ditado' },
          { 'Ferramenta': '[Minutes](/pt/power-local-llm/minutes-review)', 'Citado nas fontes': 'MIT; Mac/Windows/Linux; memória Markdown para agentes' },
          { 'Ferramenta': '[Anarlog](/pt/power-local-llm/anarlog-review)', 'Citado nas fontes': 'MIT; Mac/Windows/Linux; bloco de notas sem bot' },
          { 'Ferramenta': '[Meetily](/pt/power-local-llm/meetily-review)', 'Citado nas fontes': 'MIT; Mac/Windows; notas de reuniões' },
          { 'Ferramenta': '[Amical](/pt/power-local-llm/amical-review)', 'Citado nas fontes': 'MIT; Mac/Windows; ditado' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Preciso de uma conta para usar o DoodleNote?',
            a: 'Segundo o fabricante, o aplicativo local não exige conta do DoodleNote. Uma conta é necessária para o serviço opcional Sync, e um provedor de IA externo exige a sua própria conta de API. O site pede um endereço de e-mail antes do download.',
          },
          {
            q: 'O DoodleNote transcreve no meu computador ou na nuvem?',
            a: 'Segundo o fabricante, a transcrição roda no seu computador: com um motor Swift no Apple Silicon e um motor de fala local empacotado no Windows. A configuração baixa os modelos de fala. A PromptQuorum não testou a precisão nem mediu a velocidade.',
          },
          {
            q: 'Qual IA escreve as notas?',
            a: 'Você escolhe nas Configurações. Segundo o fabricante, um modelo local baixado (a política de privacidade cita Qwen, Llama e Gemma, e o Ollama em localhost) mantém o conteúdo no seu computador, enquanto um provedor externo com a sua própria chave de API (Anthropic, OpenAI, xAI ou Google Gemini, segundo a política) recebe o conteúdo da solicitação. A PromptQuorum não testou nenhum modelo.',
          },
          {
            q: 'O DoodleNote é grátis?',
            a: 'Segundo o fabricante, o aplicativo local é gratuito, não exige conta e não limita reuniões, e o Sync hospedado opcional custa 10 dólares americanos por usuário por mês. O código tem licença MIT, enquanto o nome e o mascote são marcas reservadas. Segundo o README, os modelos locais e as bibliotecas mantêm as suas próprias licenças. Um provedor de IA externo é cobrado por esse provedor. A PromptQuorum leu a página de preços e o README para isso.',
          },
          {
            q: 'Em quais plataformas o DoodleNote roda?',
            a: 'Segundo o fabricante, o macOS em Apple Silicon (macOS 14 ou posterior) é compatível e o Windows 10 e 11 (64 bits) é uma beta com instalador não assinado. O README lista um app para iPhone como em desenvolvimento e o ditado Bark como exclusivo do Mac. A PromptQuorum não executou os instaladores.',
          },
          {
            q: 'O que é o Bark?',
            a: 'Segundo o fabricante, o Bark é uma função de ditado incluída para Macs com Apple Silicon: você aperta um atalho, fala, e suas palavras são digitadas no app que você está usando. O fabricante diz que a fala é reconhecida no Mac, o áudio não é guardado e o Bark fica desligado até você ativá-lo nas Configurações. A PromptQuorum não o testou.',
          },
          {
            q: 'O que sai do meu computador se eu ativar o Sync?',
            a: 'Segundo a política de privacidade, o Sync envia o conteúdo de reunião que você escolher, como títulos, notas, transcrições, rótulos de falantes, pastas e anexos, mas não o áudio das gravações. Os links de compartilhamento podem ser abertos por quem os tiver até expirarem ou serem revogados. A PromptQuorum não inspecionou o tráfego.',
          },
          {
            q: 'Preciso avisar as pessoas de que estou gravando?',
            a: 'Depende de onde você e os outros participantes estão, e muitos lugares exigem consentimento para gravar uma chamada. Os termos do fabricante dizem que você é responsável por qualquer consentimento exigido. Verifique as regras que se aplicam a você; isto não é aconselhamento jurídico.',
          },
          {
            q: 'Um assistente de IA pode ler minhas notas?',
            a: 'Segundo o fabricante, um servidor MCP local opcional somente leitura permite que assistentes compatíveis pesquisem suas notas e transcrições, e uma opção hospedada lê a cópia do Sync. O fabricante acrescenta que o assistente conectado pode enviar o que lê ao seu próprio provedor. A PromptQuorum não testou nenhum cliente.',
          },
          {
            q: 'Onde está o código-fonte e com que frequência é atualizado?',
            a: 'O código-fonte é público sob licença MIT no [repositório do GitHub](https://github.com/Onyx-Dev-Labs/doodle-note). A versão 1.0.2 foi lançada em 21 de dezembro de 2026, e o registro de alterações lista a 1.0.0 em 9 de novembro, a 1.0.1 em 12 de novembro e a 1.0.2 em 21 de dezembro de 2026. Com versões tão frequentes, os recursos descritos aqui podem já ter mudado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O DoodleNote vale uma olhada se você quer notas de reuniões sem bot em um Mac com Apple Silicon, com a opção de um modelo de notas local ou da sua própria conta de API.**',
          'No papel ele cobre muita coisa e é desenvolvido ativamente: a versão 1.0.2 saiu em 21 de dezembro de 2026 e, segundo o fabricante, o áudio fica no seu computador, com o Sync e os provedores externos como exceções opcionais. O código e a licença são públicos.',
          'As contrapartidas também são reais: o repositório foi criado em julho de 2026, o Windows é uma beta não assinada, Macs com Intel e Linux não são atendidos, o app para iPhone não foi lançado, não se encontrou endereço de empresa nem aviso legal, e a PromptQuorum não testou nada. Experimente com uma gravação curta e com consentimento antes de confiar nele.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do DoodleNote](https://www.doodlenote.ai) — recursos, plataformas e downloads, lido em 24 de dezembro de 2026.',
          '[Página de preços](https://www.doodlenote.ai/pricing) — afirmações do fabricante sobre plano e licença, lido em 24 de dezembro de 2026.',
          '[Política de privacidade](https://www.doodlenote.ai/privacy) — afirmações do fabricante sobre dados (em vigor desde 29 de outubro de 2026), lido em 24 de dezembro de 2026.',
          '[Termos de serviço](https://www.doodlenote.ai/terms) — licença, cobrança e responsabilidade pela gravação, lido em 24 de dezembro de 2026.',
          '[Registro de alterações](https://www.doodlenote.ai/changelog) — notas de versão até a 1.0.2, lido em 24 de dezembro de 2026.',
          '[Ajuda e guias](https://www.doodlenote.ai/help) — instalação, modelo de notas, o que fica local e acesso de agentes, lido em 24 de dezembro de 2026.',
          '[Repositório do GitHub](https://github.com/Onyx-Dev-Labs/doodle-note) — licença, README e política de segurança, lido em 24 de dezembro de 2026.',
          '[Versões do GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — datas de versão e arquivos do macOS, lido em 24 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — texto para fala, fala para texto e agentes de voz lado a lado.',
          '[Análise do Minutes](/pt/power-local-llm/minutes-review) — memória de reuniões e ditado salva como arquivos Markdown.',
          '[Análise do Anarlog](/pt/power-local-llm/anarlog-review) — um bloco de notas de reuniões de código aberto sem bot.',
          '[Análise do Meetily](/pt/power-local-llm/meetily-review) — um assistente de notas de reuniões de código aberto para Mac e Windows.',
          '[Análise do Amical](/pt/power-local-llm/amical-review) — ditado de código aberto para Mac e Windows.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-ja.webp',
    title: 'DoodleNoteレビュー：MacとWindowsで使えるローカル優先の議事録とBark音声入力',
    seoTitle: 'DoodleNoteレビュー：ローカル優先の議事録と音声入力',
    intro:
      'DoodleNote 1.0.2は、Onyx Dev Labsが公開するMITライセンスのデスクトップアプリです。自分のコンピューターから会議を録音し、デバイス上で文字起こしをして、文字起こしと手元のメモから要約を作ります。メーカーによると、ローカル版はアカウント不要で会議数の上限もなく、ノートはダウンロードしたローカルモデルか、自分で用意するAPIキーで作成されます。任意のSync（同期）サービスは1ユーザーあたり月額10米ドルです。Barkという音声入力機能は、Macの任意のアプリに入力できます。このレビューは公式サイト、プライバシーポリシー、利用規約、およびGitHubリポジトリとそのリリースに基づいており、2026年12月24日に確認しました。PromptQuorumはこのアプリを実機で検証していません。',
    metaDescription:
      'DoodleNoteは、会議をデバイス上で文字起こしし、ローカルモデルまたは自分のAPIキーでノートを作るMITライセンスのデスクトップアプリ。Syncはメーカーによると月額10米ドル。未検証。',
    twitterDescription:
      'DoodleNote：MacとWindows向けのMITライセンスの議事録アプリ。デバイス上の文字起こし、ローカルモデルまたは自分のキーでのノート作成、Bark音声入力を備える。メーカーによる情報で、未検証。',
    audience:
      '会議が多くボットなしで議事録を取りたい人、任意のアプリに音声入力したいMacユーザー、コードが公開されていてローカルモデルでノートを作れるアプリを好む読者',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DoodleNoteレビュー',
    targetKeywords: [
      'DoodleNote レビュー',
      'ローカル議事録アプリ',
      'ボットなし会議文字起こし',
      'Mac デバイス上 議事録',
      'オープンソース 議事録アプリ',
      'Bark 音声入力 Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNoteは、会議を録音し、デバイス上で文字起こしをして、ローカルモデルまたは自分のAPIキーでノートを作るMITライセンスのデスクトップアプリです。** メーカーによると（2026年12月24日確認）、ローカル版はアカウント不要で、Syncは任意で月額10米ドル（1ユーザーあたり）です。PromptQuorumは検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'DoodleNoteとは何で、誰に向いていますか？',
        answer:
          'DoodleNoteは、Onyx Dev LabsがGitHubで公開開発している議事録アプリです。会議にボットを入れずに通話を録音し、文字起こしを自分のコンピューターに残し、メーカーの説明どおりローカルモデルで、または自分のAPIアカウントでノートを作りたい人に向いています。',
        bullets: [
          'MITライセンス。対応プラットフォームはmacOS（Apple Silicon、macOS 14以降）で、Windows 10と11は署名なしインストーラーのベータ版です。iPhoneアプリは開発中と記載されています。',
          'ボットを参加させず、自分側の音声から録音します。メーカーによると、音声はコンピューター上で文字起こしされ、Syncは録音を送信しません。',
          'ノートは、ダウンロードしたローカルモデルか、自分のAPIキーを使う外部プロバイダーで作れます。後者では文字起こしの内容がそのプロバイダーに送られます。',
          'Apple Silicon Mac向けの内蔵音声入力Barkは、話した内容を任意のアプリに入力します。メーカーによると、音声認識はMac上で行われ、音声は保存されません。',
          'バージョン1.0.2は2026年12月21日に公開され、同日にメインブランチにも最後のコード変更がありました（最終アップストリーム更新、古さの警告なし）。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '概要', anchor: 'overview' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '機能', anchor: 'features' },
      { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '代替ツール', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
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
            text: 'メーカーによると、DoodleNoteはローカル優先のデスクトップアプリで、ボットなしで会議を録音し、自分のコンピューター上で文字起こしをして、ダウンロードしたローカルモデルまたは自分で用意したAPIキーでノートを作ります。',
          },
          {
            type: 'plain-terms',
            text: '通話の自分側で耳を傾けるノートのようなものです。録音を始めて数行メモすると、アプリがそのメモとデバイス上の文字起こしを組み合わせ、決定事項と次のステップを含む要約にします。要約をどこで作るかは選べます。自分のコンピューター上のローカルモデルか、自分のキーを使う外部プロバイダーです。',
          },
        ],
        items: [
          '公式サイトからインストーラーをダウンロードします。Apple Silicon Mac（macOS 14以降）向けのDMGか、Windows 10・11向けのベータ版インストーラーです。',
          'メーカーによると、録音と文字起こしはコンピューター上で動きます。ローカル版にDoodleNoteアカウントは不要で、メーカーによると会議数の上限もありません。',
          '設定でノート用モデルを選びます。ダウンロードしたローカルモデルか、自分のAPIキーを使う外部プロバイダーで、後者ではリクエストの内容がそのプロバイダーに送られます。',
          'Sync、共有リンク、ワークスペース、ホスト型エージェントアクセスは任意です。メーカーはSyncを1ユーザーあたり月額10米ドルとし、会議の内容は送るが録音音声は送らないとしています。',
          'PromptQuorumはアプリを検証していないため、文字起こしの精度、ノートの品質、データに関する説明は未検証です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '他の人の録音には、あなたと相手のいる場所によって同意が必要になる場合があります。メーカーの利用規約には、会話の録音、文字起こし、保存、共有に必要な同意を得る責任は利用者にあると書かれています。通話を録音する前に、自分に適用される規則を確認してください。これは法的助言ではありません。',
          },
          {
            type: 'note',
            text: 'メーカーのプライバシーポリシーによると、会議がデバイスの外に出るのは、任意のクラウド機能を有効にした場合か、外部AIプロバイダーを指定した場合に限られます。外部プロバイダーを使うと、会議のタイトル、文字起こし、ノート、話者ラベル、質問が送られることがあります。PromptQuorumはネットワーク通信を検査していないため、メーカーの記述以上のことは確認できません。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概要',
        content: [
          '**DoodleNoteは、マイクと通話相手側の音声を録音し、デバイス上で文字起こしをしてノートを下書きするMITライセンスの議事録アプリで、macOS向けと、Windowsベータ版があります。**',
          '[github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note)で公開開発されており、プライバシーポリシーが運営者として挙げるOnyx Dev Labsが開発しています。リポジトリは2026年7月に作成され、バージョン1.0.2は2026年12月21日に公開、メインブランチも同日に更新されたため、最終アップストリーム更新は2026年12月21日で、プロジェクトが古いという警告は付きません。PromptQuorumはメーカーのページに会社の住所、運営者情報の掲載ページ、準拠法の記載を見つけられなかったため、会社がどの国にあるかは述べられません。',
          'READMEとサイトによると、DoodleNoteは手元のメモと文字起こしを組み合わせ、決定事項、アクションアイテム、担当者を含む要約にし、編集可能な話者ラベルとタイムスタンプを保持し、複数の会議にまたがる質問もできます。フォルダー、検索、ノートテンプレート、Microsoft 365とGoogleカレンダーの通知、互換AIツール向けの任意の読み取り専用MCPサーバーも備えます。Apple Silicon Mac向けの音声入力機能Barkも含まれます。',
          'PromptQuorumはアプリを実行しておらず、文字起こしの精度、話者ラベル、音声入力の品質、各モデルが作るノートの品質を確認していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーは公式サイトからダウンロードします。先にメールアドレスの入力が求められ、GitHubのリリースページにはmacOS用のDMGとZIPも掲載されています。**',
          'GitHubのv1.0.2リリースには、Apple Silicon Mac向けのDMGとZIPが掲載されています。サイトではmacOS版とWindowsベータ版をダウンロードできます。プライバシーポリシーによると、ダウンロードを依頼するとメールアドレス、プラットフォーム、マーケティングメールについての選択が保存されます。メーカーの変更履歴によると、アプリは自動更新されます。',
        ],
        columns: ['プラットフォーム', 'パッケージ'],
        rows: [
          { 'プラットフォーム': 'macOS（Apple Silicon）', 'パッケージ': 'サイトまたはGitHubのDMG' },
          { 'プラットフォーム': 'Windows 10 / 11（x64）', 'パッケージ': 'インストーラー、ベータ、署名なし' },
          { 'プラットフォーム': 'iPhone / iPad', 'パッケージ': '開発中、リリースなし' },
          { 'プラットフォーム': '[ソースコード](https://github.com/Onyx-Dev-Labs/doodle-note)', 'パッケージ': 'MIT、pnpmでビルド' },
        ],
        note: '[公式サイト](https://www.doodlenote.ai)からダウンロードしてください。[GitHubのリリースページ](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest)にはmacOS用ファイルが掲載されています。PromptQuorumはインストーラーを実行していません。インストールガイドによると、Windows用インストーラーは署名されていないため、インストール前にSmartScreenが警告します。公式のダウンロードページから入手したものか確認してください。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        content: [
          '**DoodleNoteにはmacOS 14以降のApple Silicon Mac、または64ビットのWindows 10・11 PCが必要です。確認した情報源にメモリやGPUの最小要件は載っていません。**',
          '一覧はインストールガイドとREADMEに基づきます。音声モデルとローカルのノート用モデルはアプリ内でダウンロードされ、提示されるモデルはデバイスによって異なります。PromptQuorumはメモリ使用量、速度、ディスク使用量を測定していません。',
        ],
        columns: ['項目', '記載されている値'],
        rows: [
          { '項目': 'macOS', '記載されている値': 'Apple Silicon、macOS 14以降' },
          { '項目': 'Windows', '記載されている値': '64ビットWindows 10・11、ベータ' },
          { '項目': 'Bark音声入力', '記載されている値': 'macOSのApple Siliconのみ' },
          { '項目': 'ノート用モデル', '記載されている値': 'ローカルモデルまたは自分のAPIキー' },
          { '項目': 'メモリとGPU', '記載されている値': '記載なし' },
        ],
        note: 'インストールガイドによると、インストーラーと最初のモデルダウンロードのためにインターネット接続が必要で、セットアップが失敗したら空きディスク容量を確認します。ローカル生成が遅い場合は、メモリを多く使うアプリを閉じ、選べるなら小さい対応モデルを選ぶよう案内されています。',
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**DoodleNoteはまず録音とノート作成のアプリで、Bark音声入力、質問機能、エージェントアクセスがその周りにあります。** 以下はすべて、READMEとサイト、ヘルプガイドに基づくメーカーの主張です。',
        ],
        items: [
          '録音：MacとWindowsで、マイクと通話相手側のシステム音声を録音します。通話にボットは入らず、カレンダー連動の通知で開始と停止を促します。',
          '文字起こし：コンピューター上で動作します。Apple SiliconではFluidAudioをベースにしたSwiftエンジン、Windowsでは同梱のローカル音声エンジンを使い、変更履歴によるとWindowsのモデルは固定されたチェックサムで検証されます。',
          'ノート：手元のメモと文字起こしから、決定事項、アクションアイテム、担当者を含む要約を作ります。編集可能な話者ラベルとタイムスタンプも残り、テンプレート、フォルダー、全文検索があります。',
          '質問：1つの会議、または複数の会議について質問すると、引用付きで回答が返ります。',
          'ノート用モデル：ダウンロードしたローカルモデル、または自分のAPIアカウントを使う外部プロバイダーです。プライバシーポリシーはローカルモデルとしてQwen、Llama、Gemma、localhost上のOllama、プロバイダーとしてAnthropic、OpenAI、xAI、Google Geminiを挙げています。',
          'Bark：Apple Silicon Macでショートカットを押すと、使用中のアプリに入力する音声入力が始まります。有効にするまでオフで、任意の「自分の声のみ」モード、軽い整形または完全な整形、個人辞書があります。',
          'エージェント：任意の読み取り専用ローカルMCPサーバーにより、互換AIツールがノートと文字起こしを検索できます。ホスト型MCPはSyncのコピーを読み取ります。',
          'Syncと共有：デバイス間の同期、ウェブライブラリ、読み取り専用の共有リンク、チームワークスペースを提供する、任意の有料Syncがあります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**メーカーによると、録音、文字起こし、保存はコンピューター上で行われ、データがそこを離れるのは任意のクラウド機能を有効にした場合か外部AIプロバイダーを選んだ場合のみです。PromptQuorumはネットワーク通信を検査しておらず、これを確認できません。**',
          '2026年10月29日施行のプライバシーポリシーには、DoodleNoteはアカウントなしでデバイス上の会議を録音、文字起こし、保存、検索、要約でき、Syncは会議の音声をアップロードしないと書かれています。メーカーは個人情報を販売せず、会議の内容を広告に使わないとしています。',
          '外部AIプロバイダーを選ぶと、会議のタイトル、文字起こし、ノート、話者ラベル、質問、関連する会話履歴がそのプロバイダーに送られることがありますが、ノート生成のために会議の音声は送られないと、ポリシーは述べています。ローカルモデルとOllamaでは、DoodleNoteがその内容を受け取る必要はありません。Syncを有効にすると、ノート、文字起こし、添付ファイルがメーカーのホスト型サービスにアップロードされ、ポリシーによれば同サービスはVercel、Neon、Stripeなどのプロバイダーを利用します。有効な公開共有リンクを持つ人は、期限切れまたは取り消しまで共有内容を開けます。',
          'メーカーによると、コードはMITライセンスで公開されているためデータの流れを監査でき、脆弱性はGitHubの非公開プロセスで報告します。録音の同意に関する責任は利用者にあると、メーカーの利用規約は定めています。PromptQuorumはこれらを監査していません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        content: [
          '**DoodleNoteは、ボットなしで議事録を取りたく、若くて変化の速いアプリを受け入れられる人に向いています。**',
        ],
        items: [
          '通話が多く、文字起こしと要約をメーカーの説明どおり自分のコンピューターに残したいApple Silicon Macユーザー。',
          '任意のアプリに音声入力もしたいMacユーザー。Barkが同じインストールで加わります。',
          'ローカルのノート用モデルと自分のAPIアカウントのどちらかを選びたい読者。',
          'コードとライセンスが公開されているプロジェクトを好む人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        content: [
          '**DoodleNoteには向かない場面があり、確認できていない点もいくつかあります。**',
        ],
        items: [
          '向かない人：Intel Macのユーザー。リリースにあるのはApple Silicon向けビルドのみです。',
          '向かない人：Linuxユーザー。Linux向けビルドは掲載されていません。',
          '向かない人：今すぐiPhoneアプリが必要な人。READMEでは開発中とされています。',
          '向かない人：署名済みのWindowsインストーラーが必要な人。メーカーはWindows版を署名なしのベータ版としています。',
          '未検証：文字起こしの精度、話者ラベル、音声入力の品質、速度、各モデルが作るノートの品質。PromptQuorumはアプリを実行していません。',
          '未検証：音声がコンピューターに残り、Syncが録音をアップロードしないというメーカーの説明。PromptQuorumはネットワーク通信を検査していません。',
          '未検証：特定のローカルモデルに必要なメモリ量と、お使いのデバイスに提示されるローカルモデルの種類。',
          '未検証：会社がどの国にあるか。プライバシーポリシーと利用規約にはOnyx Dev Labsの名前はあるものの住所はなく、PromptQuorumは所在地情報のページを見つけられませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNoteと代替ツールの比較',
        itemHeadings: true,
        content: [
          '**DoodleNoteは議事録ツールや音声入力アプリと機能が重なりますが、PromptQuorumは実機で比較していません。** 以下のツールはディレクトリに掲載されており、それぞれのレビューに基づいて説明しています。',
        ],
        columns: ['ツール', '出典での記載'],
        rows: [
          { 'ツール': 'DoodleNote', '出典での記載': 'MIT、Mac/Windowsベータ、議事録と音声入力' },
          { 'ツール': '[Minutes](/ja/power-local-llm/minutes-review)', '出典での記載': 'MIT、Mac/Windows/Linux、エージェント向けMarkdownメモリ' },
          { 'ツール': '[Anarlog](/ja/power-local-llm/anarlog-review)', '出典での記載': 'MIT、Mac/Windows/Linux、ボットなしの議事メモ' },
          { 'ツール': '[Meetily](/ja/power-local-llm/meetily-review)', '出典での記載': 'MIT、Mac/Windows、議事録' },
          { 'ツール': '[Amical](/ja/power-local-llm/amical-review)', '出典での記載': 'MIT、Mac/Windows、音声入力' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'DoodleNoteを使うのにアカウントは必要ですか？',
            a: 'メーカーによると、ローカル版にDoodleNoteアカウントは不要です。アカウントが必要なのは任意のSyncサービスで、外部AIプロバイダーには各社のAPIアカウントが必要です。ダウンロード前にサイトでメールアドレスの入力が求められます。',
          },
          {
            q: 'DoodleNoteの文字起こしは自分のコンピューターで行われますか、クラウドですか？',
            a: 'メーカーによると、文字起こしはコンピューター上で行われます。Apple SiliconではSwiftエンジン、Windowsでは同梱のローカル音声エンジンを使います。セットアップ時に音声モデルがダウンロードされます。PromptQuorumは精度の検証も速度の測定もしていません。',
          },
          {
            q: 'ノートはどのAIが作りますか？',
            a: '設定で選びます。メーカーによると、ダウンロードしたローカルモデル（プライバシーポリシーはQwen、Llama、Gemma、localhost上のOllamaを挙げています）なら内容はコンピューターに残り、自分のAPIキーを使う外部プロバイダー（ポリシーによればAnthropic、OpenAI、xAI、Google Gemini）はリクエストの内容を受け取ります。PromptQuorumはどのモデルも検証していません。',
          },
          {
            q: 'DoodleNoteは無料ですか？',
            a: 'メーカーによると、ローカル版は無料でアカウント不要、会議数の上限もなく、任意のホスト型Syncは1ユーザーあたり月額10米ドルです。コードはMITライセンスですが、名称とマスコットは留保された商標です。READMEによると、ローカルモデルとライブラリはそれぞれ独自のライセンスを保持します。外部AIプロバイダーの利用料はそのプロバイダーが請求します。PromptQuorumは料金ページとREADMEを読んで確認しました。',
          },
          {
            q: 'DoodleNoteはどのプラットフォームで動きますか？',
            a: 'メーカーによると、Apple Silicon上のmacOS（macOS 14以降）に対応し、Windows 10・11（64ビット）は署名なしインストーラーのベータ版です。READMEではiPhoneアプリは開発中、BarkはMac専用とされています。PromptQuorumはインストーラーを実行していません。',
          },
          {
            q: 'Barkとは何ですか？',
            a: 'メーカーによると、BarkはApple Silicon Mac向けに含まれる音声入力機能で、ショートカットを押して話すと、使用中のアプリに言葉が入力されます。メーカーは、音声認識はMac上で行われ、音声は保存されず、設定で有効にするまでオフだと説明しています。PromptQuorumは検証していません。',
          },
          {
            q: 'Syncを有効にすると、何がコンピューターの外に出ますか？',
            a: 'プライバシーポリシーによると、Syncは選んだ会議の内容（タイトル、ノート、文字起こし、話者ラベル、フォルダー、添付ファイルなど）をアップロードしますが、録音音声はアップロードしません。共有リンクは、期限切れまたは取り消しまで、リンクを持つ人なら誰でも開けます。PromptQuorumは通信を検査していません。',
          },
          {
            q: '録音していることを相手に伝える必要はありますか？',
            a: 'あなたと他の参加者がどこにいるかによって異なり、通話の録音に同意を求める地域は多くあります。メーカーの利用規約には、必要な同意を得る責任は利用者にあると書かれています。自分に適用される規則を確認してください。これは法的助言ではありません。',
          },
          {
            q: 'AIアシスタントは自分のノートを読めますか？',
            a: 'メーカーによると、任意の読み取り専用ローカルMCPサーバーで、互換アシスタントがノートと文字起こしを検索でき、ホスト型ではSyncのコピーを読み取ります。接続したアシスタントが読み取った内容を自社のプロバイダーに送ることがあると、メーカーは付け加えています。PromptQuorumはどのクライアントも検証していません。',
          },
          {
            q: 'ソースコードはどこにあり、どのくらいの頻度で更新されますか？',
            a: 'ソースコードは[GitHubリポジトリ](https://github.com/Onyx-Dev-Labs/doodle-note)でMITライセンスにより公開されています。バージョン1.0.2は2026年12月21日に公開され、変更履歴には1.0.0が11月9日、1.0.1が11月12日、1.0.2が12月21日と記載されています。リリースの間隔が短いため、ここで説明した機能はすでに変わっている可能性があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '**ボットなしの議事録を、Apple Silicon Mac上で、ローカルのノート用モデルか自分のAPIアカウントを選んで使いたいなら、DoodleNoteは試す価値があります。**',
          '紙の上では多くをカバーし、開発も活発です。バージョン1.0.2は2026年12月21日に公開され、メーカーによれば音声はコンピューターに残り、Syncと外部プロバイダーは任意の例外です。コードとライセンスは公開されています。',
          'トレードオフも現実的です。リポジトリは2026年7月の作成で、Windowsは署名なしのベータ版、Intel MacとLinuxは対象外、iPhoneアプリは未公開で、会社の住所や所在地情報のページも見つからず、PromptQuorumはどれも検証していません。頼る前に、同意を得た短い録音で試してください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[DoodleNote公式サイト](https://www.doodlenote.ai) — 機能、プラットフォーム、ダウンロード。2026年12月24日に確認。',
          '[料金ページ](https://www.doodlenote.ai/pricing) — プランとライセンスに関するメーカーの記述。2026年12月24日に確認。',
          '[プライバシーポリシー](https://www.doodlenote.ai/privacy) — データに関するメーカーの記述（2026年10月29日施行）。2026年12月24日に確認。',
          '[利用規約](https://www.doodlenote.ai/terms) — ライセンス、課金、録音に関する責任。2026年12月24日に確認。',
          '[変更履歴](https://www.doodlenote.ai/changelog) — 1.0.2までのリリースノート。2026年12月24日に確認。',
          '[ヘルプとガイド](https://www.doodlenote.ai/help) — インストール、ノート用モデル、ローカルに残るもの、エージェントアクセス。2026年12月24日に確認。',
          '[GitHubリポジトリ](https://github.com/Onyx-Dev-Labs/doodle-note) — ライセンス、README、セキュリティポリシー。2026年12月24日に確認。',
          '[GitHubリリース](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — リリース日とmacOS用ファイル。2026年12月24日に確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカル音声ツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声合成、音声認識、音声エージェントを並べて比較。',
          '[Minutesレビュー](/ja/power-local-llm/minutes-review) — 会議と音声入力をMarkdownファイルで残すメモリ。',
          '[Anarlogレビュー](/ja/power-local-llm/anarlog-review) — ボットなしのオープンソース議事メモ。',
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review) — MacとWindows向けのオープンソース議事録ツール。',
          '[Amicalレビュー](/ja/power-local-llm/amical-review) — MacとWindows向けのオープンソース音声入力。',
          '[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-zh.webp',
    title: 'DoodleNote 评测：适用于 Mac 和 Windows 的本地优先会议纪要与 Bark 听写',
    seoTitle: 'DoodleNote 评测：本地优先的会议纪要与听写',
    intro:
      'DoodleNote 1.0.2 是 Onyx Dev Labs 推出的 MIT 许可桌面应用，可在你自己的电脑上录制会议，在设备上转写，再把转写内容和你的零散笔记整理成摘要。据厂商称，本地版无需账号、不限会议数量；笔记由下载的本地模型或你自备的 API 密钥生成，可选的 Sync 同步服务每位用户每月 10 美元。名为 Bark 的听写功能可在 Mac 上的任何应用中输入文字。本评测基于官方网站、隐私政策、服务条款以及 GitHub 仓库及其发布版本，阅读于 2026 年 12 月 24 日。PromptQuorum 未对该应用进行实际测试。',
    metaDescription:
      'DoodleNote 是 MIT 许可的桌面应用，在设备上转写会议，并用本地模型或你的 API 密钥生成笔记；据厂商称 Sync 每位用户每月 10 美元。未测试。',
    twitterDescription:
      'DoodleNote：适用于 Mac 和 Windows 的 MIT 许可会议纪要应用，设备上转写，可用本地模型或自备密钥生成笔记，并含 Bark 听写。信息来自厂商，未测试。',
    audience:
      '电话和会议很多、想要不带机器人的会议纪要的人，想在任何应用中听写的 Mac 用户，以及偏好代码公开、笔记可由本地模型生成的应用的读者',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DoodleNote 评测',
    targetKeywords: [
      'DoodleNote 评测',
      '本地会议纪要应用',
      '无机器人会议转写',
      'Mac 设备端会议纪要',
      '开源会议纪要工具',
      'Bark 听写 Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote 是 MIT 许可的桌面应用，可录制会议、在设备上转写，并用本地模型或你自己的 API 密钥生成笔记。** 据厂商称（阅读于 2026 年 12 月 24 日），本地版无需账号；Sync 为可选项，每位用户每月 10 美元。PromptQuorum 未测试。',
    quickAnswerTop: {
      zh: {
        question: 'DoodleNote 是什么，适合谁？',
        answer:
          'DoodleNote 是 Onyx Dev Labs 在 GitHub 上公开开发的会议纪要应用。适合想在会议中不拉入机器人就录制通话、把转写内容留在自己电脑上，并按厂商描述用本地模型或自己的 API 账号生成笔记的人。',
        bullets: [
          'MIT 许可；受支持的平台是 macOS（Apple Silicon，macOS 14 或更高版本），Windows 10 和 11 为安装包未签名的测试版；iPhone 应用列为开发中。',
          '从你这一侧录制通话，不会有机器人加入；据厂商称，音频在你的电脑上转写，Sync 不会上传录音。',
          '笔记可来自下载的本地模型，也可来自使用你自己 API 密钥的外部服务商；后者会把转写内容发送给该服务商。',
          '面向 Apple Silicon Mac 的内置听写功能 Bark 可把语音文字输入任何应用；据厂商称，语音在 Mac 上识别，不保留音频。',
          '1.0.2 版于 2026 年 12 月 21 日发布，主分支的最近一次代码改动也在同一天（最后一次上游更新，无过期警告）。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '概览', anchor: 'overview' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '功能', anchor: 'features' },
      { label: '隐私与数据流向', anchor: 'privacy' },
      { label: '适合谁', anchor: 'who-should-use' },
      { label: '未能核实的内容', anchor: 'who-should-not-use' },
      { label: '替代方案', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: '据厂商称，DoodleNote 是本地优先的桌面应用，无需机器人即可录制会议，在你的电脑上转写，并用下载的本地模型或你自备的 API 密钥生成笔记。',
          },
          {
            type: 'plain-terms',
            text: '把它想象成一本从你这一侧听通话的笔记本：你按下录制，随手记几行，应用就把你的零散笔记和设备上的转写合成一份含决定与后续步骤的摘要。摘要在哪里生成由你选择：在你的电脑上用本地模型，或交给使用你自己密钥的外部服务商。',
          },
        ],
        items: [
          '从官方网站下载安装包：适用于 Apple Silicon Mac（macOS 14 或更高版本）的 DMG，或适用于 Windows 10 和 11 的测试版安装程序。',
          '据厂商称，录制和转写在你的电脑上运行；本地版无需 DoodleNote 账号，且据厂商称不限会议数量。',
          '在设置中选择笔记模型：下载的本地模型，或使用你自己 API 密钥的外部服务商，后者会把请求内容发送给该服务商。',
          'Sync、共享链接、工作区和托管的智能体访问均为可选；厂商给 Sync 定价为每位用户每月 10 美元，并称它上传会议内容但不上传录音音频。',
          'PromptQuorum 未测试该应用，因此转写准确度、笔记质量和有关数据的说法均未经验证。',
        ],
        callouts: [
          {
            type: 'note',
            text: '录制他人可能需要对方同意，取决于你和对方所在的地点。厂商的服务条款称，录制、转写、存储或分享对话所需的任何同意由你负责取得。录制通话前请确认适用于你的规定。这不是法律建议。',
          },
          {
            type: 'note',
            text: '据厂商的隐私政策，只有当你启用可选的云功能，或让应用使用外部 AI 服务商时，会议才会离开你的设备；使用外部服务商时，会议标题、转写、笔记、说话人标签和你的提问可能会发送给它。PromptQuorum 未检查网络流量，因此无法在厂商所述之外确认这些说法。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概览',
        content: [
          '**DoodleNote 是 MIT 许可的会议纪要应用，录制麦克风和通话对方的声音，在设备上转写并起草笔记，提供 macOS 版和 Windows 测试版。**',
          '它在 [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note) 公开开发，由隐私政策中列为运营方的 Onyx Dev Labs 制作。仓库创建于 2026 年 7 月，1.0.2 版于 2026 年 12 月 21 日发布，主分支同日也有改动，因此最后一次上游更新是 2026 年 12 月 21 日，不适用项目过期警告。PromptQuorum 在厂商页面上没有找到公司地址、法律声明或适用法律的说明，因此无法说明该公司位于哪个国家。',
          '据 README 和网站，DoodleNote 把你的零散笔记与转写合成含决定、待办事项和负责人的摘要，保留可编辑的说话人标签和时间戳，并支持跨多场会议提问。它还提供文件夹、搜索、笔记模板、Microsoft 365 和 Google 日历提示，以及面向兼容 AI 工具的可选只读 MCP 服务器。面向 Apple Silicon Mac 的听写功能 Bark 也包含在内。',
          'PromptQuorum 未运行该应用，也未检查转写准确度、说话人标签、听写质量或任何模型生成笔记的质量。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**你从官方网站下载安装包，网站会先要求填写电子邮箱；GitHub 发布页也列出了 macOS 的 DMG 和 ZIP。**',
          'GitHub 上的 v1.0.2 发布列出了适用于 Apple Silicon Mac 的 DMG 和 ZIP。网站提供 macOS 下载和 Windows 测试版下载。据隐私政策，申请下载时会保存邮箱、平台以及你对营销邮件的选择。据厂商的更新日志，应用会自动更新。',
        ],
        columns: ['平台', '安装包'],
        rows: [
          { '平台': 'macOS（Apple Silicon）', '安装包': '网站或 GitHub 发布版 DMG' },
          { '平台': 'Windows 10 / 11（x64）', '安装包': '安装程序，测试版，未签名' },
          { '平台': 'iPhone / iPad', '安装包': '开发中，尚无发布' },
          { '平台': '[源代码](https://github.com/Onyx-Dev-Labs/doodle-note)', '安装包': 'MIT；用 pnpm 构建' },
        ],
        note: '请从[官方网站](https://www.doodlenote.ai)下载；[GitHub 发布页](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest)列出了 macOS 文件。PromptQuorum 未运行这些安装程序。据安装指南，Windows 安装程序未签名，因此安装前 SmartScreen 会发出警告；请确认安装程序来自官方下载页面。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        content: [
          '**DoodleNote 需要运行 macOS 14 或更高版本的 Apple Silicon Mac，或 64 位 Windows 10/11 电脑；已阅读的来源未公布内存或 GPU 最低要求。**',
          '清单来自安装指南和 README。语音模型和本地笔记模型在应用内下载，提供哪些模型取决于你的设备。PromptQuorum 未测量内存占用、速度或磁盘占用。',
        ],
        columns: ['项目', '所述数值'],
        rows: [
          { '项目': 'macOS', '所述数值': 'Apple Silicon，macOS 14 或更高' },
          { '项目': 'Windows', '所述数值': '64 位 Windows 10/11，测试版' },
          { '项目': 'Bark 听写', '所述数值': '仅 macOS，Apple Silicon' },
          { '项目': '笔记模型', '所述数值': '本地模型或自备 API 密钥' },
          { '项目': '内存与 GPU', '所述数值': '未公布' },
        ],
        note: '安装指南建议在安装程序和首次下载模型时保持网络连接，安装失败时检查可用磁盘空间。如果本地生成较慢，它建议关闭占用内存的应用，并在有的话选择更小的受支持模型。',
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**DoodleNote 首先是录音和笔记生成工具，Bark 听写、提问和智能体访问围绕其展开。** 以下各项均为厂商在 README、网站和帮助指南中的说法。',
        ],
        items: [
          '录制：在 Mac 和 Windows 上录制你的麦克风和通话对方的系统音频，通话中没有机器人，并有基于日历的开始和停止提示。',
          '转写：在你的电脑上运行；Apple Silicon 上使用基于 FluidAudio 的 Swift 引擎，Windows 上使用随附的本地语音引擎，据更新日志其模型会对照固定的校验和进行验证。',
          '笔记：你的零散笔记和转写会合成含决定、待办事项和负责人的摘要；可编辑的说话人标签和时间戳仍然保留，并有模板、文件夹和全文搜索。',
          '提问：针对一场会议或跨多场会议提问，并获得带引用的回答。',
          '笔记模型：下载的本地模型，或使用你自己 API 账号的外部服务商；隐私政策列出 Qwen、Llama 和 Gemma 为本地模型，localhost 上的 Ollama，以及 Anthropic、OpenAI、xAI 和 Google Gemini 为服务商。',
          'Bark：在 Apple Silicon Mac 上，按快捷键即可开始听写，文字输入到你正在使用的应用；启用前保持关闭，并有可选的“仅限我的声音”模式、轻度或完整文本整理以及个人词典。',
          '智能体：可选的只读本地 MCP 服务器让兼容的 AI 工具搜索你的笔记和转写；托管 MCP 选项读取 Sync 副本。',
          'Sync 与分享：可选的付费 Sync 提供跨设备同步、网页资料库、只读分享链接和团队工作区。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**据厂商称，录制、转写和存储在你的电脑上运行，数据只有在你启用可选云功能或选择外部 AI 服务商时才会离开；PromptQuorum 未检查网络流量，无法确认这一点。**',
          '隐私政策自 2026 年 10 月 29 日起生效，称 DoodleNote 无需账号即可在你的设备上录制、转写、存储、搜索和总结会议，且 Sync 不上传会议音频。厂商称不出售个人信息，也不将会议内容用于广告。',
          '如果选择外部 AI 服务商，政策称会议标题、转写、笔记、说话人标签、提问和相关对话历史可能会发送给它，而生成笔记时不会发送会议音频；使用本地模型和 Ollama 时，DoodleNote 无需接收这些内容。启用 Sync 后，笔记、转写和附件会上传到厂商的托管服务，据政策该服务使用 Vercel、Neon 和 Stripe 等服务商。任何持有已启用公开分享链接的人，都可以打开共享内容，直到链接过期或被撤销。',
          '据厂商称，代码以 MIT 许可公开，因此数据流向可以审计，漏洞通过 GitHub 的私密流程报告。厂商的服务条款将录制同意的责任交给你。PromptQuorum 未审计其中任何一项。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        content: [
          '**DoodleNote 适合想要不带机器人的会议纪要、并能接受一款年轻且变化很快的应用的人。**',
        ],
        items: [
          '通话很多、希望按厂商描述把转写和摘要留在自己电脑上的 Apple Silicon Mac 用户。',
          '还想在任何应用中听写的 Mac 用户，Bark 在同一安装中提供这一功能。',
          '想在本地笔记模型和自己的 API 账号之间做选择的读者。',
          '偏好代码和许可证公开的项目的用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        content: [
          '**DoodleNote 在某些情况下并不合适，也有若干细节尚未核实。**',
        ],
        items: [
          '不适合：Intel Mac 用户；发布版只列出 Apple Silicon 构建。',
          '不适合：Linux 用户，因为没有列出 Linux 构建。',
          '不适合：现在就需要 iPhone 应用的人；README 将其列为开发中。',
          '不适合：需要代码签名的 Windows 安装程序的人；厂商称 Windows 版为未签名的测试版。',
          '未核实：转写准确度、说话人标签、听写质量、速度以及任何模型生成笔记的质量。PromptQuorum 未运行该应用。',
          '未核实：厂商关于音频留在你电脑上、Sync 不上传录音的说法；PromptQuorum 未检查网络流量。',
          '未核实：某个本地模型需要多少内存，以及你的设备会提供哪些本地模型。',
          '未核实：公司位于哪个国家。隐私政策和服务条款提到 Onyx Dev Labs 但没有地址，PromptQuorum 也未找到法律声明。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote 与替代方案',
        itemHeadings: true,
        content: [
          '**DoodleNote 与会议纪要工具和听写应用有重叠；PromptQuorum 未将其与它们进行实际对比。** 以下工具已收录在目录中，并依据各自的评测加以描述。',
        ],
        columns: ['工具', '来源中的记载'],
        rows: [
          { '工具': 'DoodleNote', '来源中的记载': 'MIT；Mac/Windows 测试版；会议纪要与听写' },
          { '工具': '[Minutes](/zh/power-local-llm/minutes-review)', '来源中的记载': 'MIT；Mac/Windows/Linux；面向智能体的 Markdown 记忆' },
          { '工具': '[Anarlog](/zh/power-local-llm/anarlog-review)', '来源中的记载': 'MIT；Mac/Windows/Linux；无机器人会议记事本' },
          { '工具': '[Meetily](/zh/power-local-llm/meetily-review)', '来源中的记载': 'MIT；Mac/Windows；会议纪要' },
          { '工具': '[Amical](/zh/power-local-llm/amical-review)', '来源中的记载': 'MIT；Mac/Windows；听写' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: '使用 DoodleNote 需要账号吗？',
            a: '据厂商称，本地版不需要 DoodleNote 账号。可选的 Sync 服务需要账号，外部 AI 服务商需要各自的 API 账号。网站在下载前会要求填写电子邮箱。',
          },
          {
            q: 'DoodleNote 是在我的电脑上转写还是在云端转写？',
            a: '据厂商称，转写在你的电脑上运行：Apple Silicon 上使用 Swift 引擎，Windows 上使用随附的本地语音引擎。安装时会下载语音模型。PromptQuorum 未测试准确度，也未测量速度。',
          },
          {
            q: '由哪个 AI 生成笔记？',
            a: '你在设置中选择。据厂商称，下载的本地模型（隐私政策列出 Qwen、Llama 和 Gemma，以及 localhost 上的 Ollama）会把内容留在你的电脑上，而使用你自己 API 密钥的外部服务商（据政策为 Anthropic、OpenAI、xAI 或 Google Gemini）会收到请求内容。PromptQuorum 未测试任何模型。',
          },
          {
            q: 'DoodleNote 免费吗？',
            a: '据厂商称，本地版免费、无需账号、不限会议数量，可选的托管 Sync 每位用户每月 10 美元。代码为 MIT 许可，而名称和吉祥物是保留的商标。据 README，本地模型和库保留各自的许可证。外部 AI 服务商由其自行计费。PromptQuorum 为此阅读了价格页和 README。',
          },
          {
            q: 'DoodleNote 能在哪些平台上运行？',
            a: '据厂商称，支持 Apple Silicon 上的 macOS（macOS 14 或更高版本），Windows 10 和 11（64 位）为安装程序未签名的测试版。README 将 iPhone 应用列为开发中，并将 Bark 听写列为仅限 Mac。PromptQuorum 未运行这些安装程序。',
          },
          {
            q: 'Bark 是什么？',
            a: '据厂商称，Bark 是面向 Apple Silicon Mac 包含的听写功能：按下快捷键、说话，你的话就会输入到正在使用的应用中。厂商称语音在 Mac 上识别，不保留音频，并且在你于设置中启用之前 Bark 保持关闭。PromptQuorum 未测试。',
          },
          {
            q: '开启 Sync 后，哪些内容会离开我的电脑？',
            a: '据隐私政策，Sync 会上传你选择的会议内容，例如标题、笔记、转写、说话人标签、文件夹和附件，但不上传录音音频。拿到分享链接的人都可以打开，直到链接过期或被撤销。PromptQuorum 未检查流量。',
          },
          {
            q: '我需要告知别人我在录制他们吗？',
            a: '这取决于你和其他参与者所在的地点，许多地方要求录制通话须经同意。厂商的服务条款称，所需的任何同意由你负责。请确认适用于你的规定；这不是法律建议。',
          },
          {
            q: 'AI 助手能读取我的笔记吗？',
            a: '据厂商称，可选的只读本地 MCP 服务器让兼容的助手搜索你的笔记和转写，托管选项则读取 Sync 副本。厂商补充说，你连接的助手可能会把读取的内容发送给它自己的服务商。PromptQuorum 未测试任何客户端。',
          },
          {
            q: '源代码在哪里，更新频率如何？',
            a: '源代码以 MIT 许可公开在 [GitHub 仓库](https://github.com/Onyx-Dev-Labs/doodle-note)中。1.0.2 版于 2026 年 12 月 21 日发布，更新日志列出 1.0.0（11 月 9 日）、1.0.1（11 月 12 日）和 1.0.2（12 月 21 日）。发布如此频繁，这里描述的功能可能已经变化。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**如果你想在 Apple Silicon Mac 上使用不带机器人的会议纪要，并可在本地笔记模型和自己的 API 账号之间选择，DoodleNote 值得一看。**',
          '从纸面上看，它覆盖面广且在积极开发：1.0.2 版于 2026 年 12 月 21 日发布，据厂商称音频留在你的电脑上，Sync 和外部服务商是可选的例外。代码和许可证公开。',
          '代价同样真实：仓库创建于 2026 年 7 月，Windows 版是未签名的测试版，Intel Mac 和 Linux 不在支持范围，iPhone 应用尚未发布，也没有找到公司地址或法律声明，而且 PromptQuorum 没有测试过其中任何一项。依赖它之前，请先用一段取得同意的短录音试用。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[DoodleNote 官方网站](https://www.doodlenote.ai) — 功能、平台和下载，阅读于 2026 年 12 月 24 日。',
          '[价格页](https://www.doodlenote.ai/pricing) — 厂商关于套餐和许可证的说明，阅读于 2026 年 12 月 24 日。',
          '[隐私政策](https://www.doodlenote.ai/privacy) — 厂商关于数据的说明（2026 年 10 月 29 日生效），阅读于 2026 年 12 月 24 日。',
          '[服务条款](https://www.doodlenote.ai/terms) — 许可证、计费和录制责任，阅读于 2026 年 12 月 24 日。',
          '[更新日志](https://www.doodlenote.ai/changelog) — 截至 1.0.2 的发布说明，阅读于 2026 年 12 月 24 日。',
          '[帮助与指南](https://www.doodlenote.ai/help) — 安装、笔记模型、哪些内容留在本地以及智能体访问，阅读于 2026 年 12 月 24 日。',
          '[GitHub 仓库](https://github.com/Onyx-Dev-Labs/doodle-note) — 许可证、README 和安全政策，阅读于 2026 年 12 月 24 日。',
          '[GitHub 发布页](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — 发布日期和 macOS 文件，阅读于 2026 年 12 月 24 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音合成、语音转文字和语音智能体并排比较。',
          '[Minutes 评测](/zh/power-local-llm/minutes-review) — 以 Markdown 文件保存的会议与听写记忆。',
          '[Anarlog 评测](/zh/power-local-llm/anarlog-review) — 无机器人的开源会议记事本。',
          '[Meetily 评测](/zh/power-local-llm/meetily-review) — 适用于 Mac 和 Windows 的开源会议纪要工具。',
          '[Amical 评测](/zh/power-local-llm/amical-review) — 适用于 Mac 和 Windows 的开源听写。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-ko.webp',
    title: 'DoodleNote 리뷰: Mac과 Windows용 로컬 우선 회의록과 Bark 받아쓰기',
    seoTitle: 'DoodleNote 리뷰: 로컬 우선 회의록과 받아쓰기',
    intro:
      'DoodleNote 1.0.2는 Onyx Dev Labs가 만든 MIT 라이선스 데스크톱 앱으로, 내 컴퓨터에서 회의를 녹음하고 기기 안에서 전사한 뒤 전사 내용과 대강 적어 둔 메모를 요약으로 만들어 줍니다. 제조사에 따르면 로컬 앱은 계정이 필요 없고 회의 횟수 제한이 없으며, 노트는 내려받은 로컬 모델 또는 직접 준비한 API 키로 생성됩니다. 선택 사항인 Sync 서비스는 사용자당 월 10달러입니다. Bark라는 받아쓰기 기능은 Mac의 모든 앱에 입력해 줍니다. 이 리뷰는 공식 웹사이트, 개인정보 처리방침, 이용약관, 그리고 GitHub 저장소와 릴리스를 바탕으로 하며 2026년 12월 24일에 확인했습니다. PromptQuorum은 이 앱을 직접 테스트하지 않았습니다.',
    metaDescription:
      'DoodleNote는 회의를 기기에서 전사하고 로컬 모델이나 내 API 키로 노트를 만드는 MIT 데스크톱 앱입니다. Sync는 제조사 기준 월 10달러. 미테스트.',
    twitterDescription:
      'DoodleNote: Mac·Windows용 MIT 라이선스 회의록 앱. 기기 내 전사, 로컬 모델 또는 내 키로 노트 생성, Bark 받아쓰기. 제조사 설명 기준이며 미테스트.',
    audience:
      '회의가 많아 봇 없이 회의록을 만들고 싶은 사람, 어떤 앱에서든 받아쓰기를 하고 싶은 Mac 사용자, 코드가 공개되어 있고 로컬 모델이 노트를 작성할 수 있는 앱을 선호하는 독자',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DoodleNote 리뷰',
    targetKeywords: [
      'DoodleNote 리뷰',
      '로컬 회의록 앱',
      '봇 없는 회의 전사',
      'Mac 기기 내 회의록',
      '오픈소스 회의록 앱',
      'Bark 받아쓰기 Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote는 회의를 녹음하고 기기 안에서 전사하며 로컬 모델 또는 내 API 키로 노트를 만드는 MIT 라이선스 데스크톱 앱입니다.** 제조사에 따르면(2026년 12월 24일 확인) 로컬 앱은 계정이 필요 없고, Sync는 선택 사항으로 사용자당 월 10달러입니다. PromptQuorum은 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'DoodleNote는 무엇이며 누구에게 맞습니까?',
        answer:
          'DoodleNote는 Onyx Dev Labs가 GitHub에서 공개적으로 개발하는 회의록 앱입니다. 회의에 봇을 넣지 않고 통화를 녹음하고, 전사 내용을 내 컴퓨터에 보관하며, 제조사 설명대로 로컬 모델이나 내 API 계정으로 노트를 만들고 싶은 사람에게 맞습니다.',
        bullets: [
          'MIT 라이선스이며, 지원 플랫폼은 macOS(Apple Silicon, macOS 14 이상)이고 Windows 10·11은 서명되지 않은 설치 프로그램의 베타입니다. iPhone 앱은 개발 중으로 표기되어 있습니다.',
          '봇이 참여하지 않고 내 쪽 오디오로 녹음합니다. 제조사에 따르면 오디오는 내 컴퓨터에서 전사되며 Sync는 녹음을 업로드하지 않습니다.',
          '노트는 내려받은 로컬 모델 또는 내 API 키를 쓰는 외부 제공업체로 만들 수 있으며, 후자의 경우 전사 내용이 해당 제공업체로 전송됩니다.',
          'Apple Silicon Mac용 내장 받아쓰기 Bark는 말한 내용을 어떤 앱에든 입력합니다. 제조사에 따르면 음성 인식은 Mac에서 이루어지며 오디오는 보관되지 않습니다.',
          '버전 1.0.2는 2026년 12월 21일에 출시되었고 메인 브랜치의 마지막 코드 변경도 같은 날입니다(마지막 업스트림 업데이트, 오래됨 경고 없음).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '개요', anchor: 'overview' },
      { label: '구하는 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '기능', anchor: 'features' },
      { label: '개인정보와 데이터 흐름', anchor: 'privacy' },
      { label: '이런 분께 적합', anchor: 'who-should-use' },
      { label: '확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '대안', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '총평', anchor: 'verdict' },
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
            text: '제조사에 따르면 DoodleNote는 봇 없이 회의를 녹음하고 내 컴퓨터에서 전사하며, 내려받은 로컬 모델 또는 직접 준비한 API 키로 노트를 만드는 로컬 우선 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '통화에서 내 쪽 소리를 듣는 노트북이라고 생각하면 됩니다. 녹음을 시작하고 몇 줄 적으면, 앱이 그 메모와 기기 안에서 만든 전사를 합쳐 결정 사항과 다음 단계가 담긴 요약을 만듭니다. 요약을 어디서 만들지는 선택할 수 있습니다. 내 컴퓨터의 로컬 모델이거나, 내 키를 쓰는 외부 제공업체입니다.',
          },
        ],
        items: [
          '공식 웹사이트에서 설치 프로그램을 내려받습니다. Apple Silicon Mac(macOS 14 이상)용 DMG 또는 Windows 10·11용 베타 설치 프로그램입니다.',
          '제조사에 따르면 녹음과 전사는 내 컴퓨터에서 실행됩니다. 로컬 앱은 DoodleNote 계정이 필요 없고, 제조사에 따르면 회의 횟수 제한도 없습니다.',
          '설정에서 노트 모델을 고릅니다. 내려받은 로컬 모델 또는 내 API 키를 쓰는 외부 제공업체이며, 후자의 경우 요청 내용이 해당 제공업체로 전송됩니다.',
          'Sync, 공유 링크, 워크스페이스, 호스팅형 에이전트 접근은 선택 사항입니다. 제조사는 Sync를 사용자당 월 10달러로 책정했으며 회의 내용은 업로드하지만 녹음 오디오는 업로드하지 않는다고 밝힙니다.',
          'PromptQuorum은 앱을 테스트하지 않았으므로 전사 정확도, 노트 품질, 데이터에 관한 설명은 검증되지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '다른 사람을 녹음하려면 본인과 상대방이 있는 곳에 따라 상대방의 동의가 필요할 수 있습니다. 제조사의 이용약관은 대화를 녹음, 전사, 저장, 공유하는 데 필요한 동의를 얻을 책임이 사용자에게 있다고 밝힙니다. 통화를 녹음하기 전에 본인에게 적용되는 규칙을 확인하십시오. 이는 법률 자문이 아닙니다.',
          },
          {
            type: 'note',
            text: '제조사의 개인정보 처리방침에 따르면 회의는 선택 사항인 클라우드 기능을 켜거나 앱이 외부 AI 제공업체를 사용하도록 지정할 때만 기기를 떠납니다. 외부 제공업체를 쓰면 회의 제목, 전사, 노트, 화자 라벨, 질문이 전송될 수 있습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았으므로 제조사가 쓴 내용 이상으로 확인할 수 없습니다.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '개요',
        content: [
          '**DoodleNote는 마이크와 통화 상대 쪽 소리를 녹음하고 기기 안에서 전사해 노트 초안을 만드는 MIT 라이선스 회의록 앱으로, macOS용과 Windows 베타가 있습니다.**',
          '[github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note)에서 공개적으로 개발되며, 개인정보 처리방침이 운영자로 밝히는 Onyx Dev Labs가 만듭니다. 저장소는 2026년 7월에 만들어졌고 버전 1.0.2는 2026년 12월 21일에 출시되었으며 메인 브랜치도 같은 날 변경되었으므로, 마지막 업스트림 업데이트는 2026년 12월 21일이고 오래된 프로젝트 경고는 적용되지 않습니다. PromptQuorum은 제조사 페이지에서 회사 주소, 사업자 정보 고지, 준거법 표기를 찾지 못했으므로 회사가 어느 나라에 있는지 말할 수 없습니다.',
          'README와 웹사이트에 따르면 DoodleNote는 대강 적은 메모와 전사를 합쳐 결정 사항, 할 일, 담당자가 담긴 요약을 만들고, 편집 가능한 화자 라벨과 타임스탬프를 유지하며, 여러 회의에 걸쳐 질문할 수 있게 합니다. 폴더, 검색, 노트 템플릿, Microsoft 365와 Google 캘린더 알림, 호환되는 AI 도구를 위한 선택적 읽기 전용 MCP 서버도 있습니다. Apple Silicon Mac용 받아쓰기 기능 Bark도 포함됩니다.',
          'PromptQuorum은 앱을 실행하지 않았으며 전사 정확도, 화자 라벨, 받아쓰기 품질, 어떤 모델이 만든 노트의 품질도 확인하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**설치 프로그램은 공식 웹사이트에서 내려받으며 먼저 이메일 주소를 요구합니다. GitHub 릴리스 페이지에도 macOS용 DMG와 ZIP이 올라와 있습니다.**',
          'GitHub의 v1.0.2 릴리스에는 Apple Silicon Mac용 DMG와 ZIP이 올라와 있습니다. 웹사이트는 macOS 내려받기와 Windows 베타 내려받기를 제공합니다. 개인정보 처리방침에 따르면 내려받기를 요청할 때 이메일 주소, 플랫폼, 마케팅 이메일에 대한 선택이 저장됩니다. 제조사의 변경 내역에 따르면 앱은 스스로 업데이트됩니다.',
        ],
        columns: ['플랫폼', '패키지'],
        rows: [
          { '플랫폼': 'macOS(Apple Silicon)', '패키지': '웹사이트 또는 GitHub 릴리스 DMG' },
          { '플랫폼': 'Windows 10 / 11(x64)', '패키지': '설치 프로그램, 베타, 서명 없음' },
          { '플랫폼': 'iPhone / iPad', '패키지': '개발 중, 릴리스 없음' },
          { '플랫폼': '[소스 코드](https://github.com/Onyx-Dev-Labs/doodle-note)', '패키지': 'MIT, pnpm으로 빌드' },
        ],
        note: '[공식 웹사이트](https://www.doodlenote.ai)에서 내려받으십시오. [GitHub 릴리스 페이지](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest)에 macOS 파일이 올라와 있습니다. PromptQuorum은 설치 프로그램을 실행하지 않았습니다. 설치 안내서에 따르면 Windows 설치 프로그램은 서명되지 않아 설치 전에 SmartScreen이 경고합니다. 공식 내려받기 페이지에서 받은 파일인지 확인하십시오.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        content: [
          '**DoodleNote에는 macOS 14 이상의 Apple Silicon Mac 또는 64비트 Windows 10·11 PC가 필요합니다. 확인한 출처에는 메모리나 GPU 최소 사양이 나와 있지 않습니다.**',
          '목록은 설치 안내서와 README에서 가져왔습니다. 음성 모델과 로컬 노트 모델은 앱 안에서 내려받으며, 제공되는 모델은 기기에 따라 다릅니다. PromptQuorum은 메모리 사용량, 속도, 디스크 사용량을 측정하지 않았습니다.',
        ],
        columns: ['항목', '명시된 값'],
        rows: [
          { '항목': 'macOS', '명시된 값': 'Apple Silicon, macOS 14 이상' },
          { '항목': 'Windows', '명시된 값': '64비트 Windows 10·11, 베타' },
          { '항목': 'Bark 받아쓰기', '명시된 값': 'macOS의 Apple Silicon만' },
          { '항목': '노트 모델', '명시된 값': '로컬 모델 또는 내 API 키' },
          { '항목': '메모리와 GPU', '명시된 값': '공개되지 않음' },
        ],
        note: '설치 안내서는 설치 프로그램과 첫 모델 내려받기를 위해 인터넷 연결을 유지하고, 설정이 실패하면 여유 디스크 공간을 확인하라고 안내합니다. 로컬 생성이 느리면 메모리를 많이 쓰는 앱을 닫고, 있다면 더 작은 지원 모델을 고르라고 제안합니다.',
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**DoodleNote는 먼저 녹음기이자 노트 작성기이며, Bark 받아쓰기, 질문 기능, 에이전트 접근이 그 주변에 있습니다.** 아래 항목은 모두 README, 웹사이트, 도움말 안내서에 나온 제조사의 주장입니다.',
        ],
        items: [
          '녹음: Mac과 Windows에서 마이크와 상대 쪽 시스템 오디오를 녹음합니다. 통화에 봇이 없으며 캘린더 기반 알림으로 시작과 중지를 안내합니다.',
          '전사: 내 컴퓨터에서 실행됩니다. Apple Silicon에서는 FluidAudio 기반 Swift 엔진, Windows에서는 함께 제공되는 로컬 음성 엔진을 쓰며, 변경 내역에 따르면 Windows 모델은 고정된 체크섬으로 검증됩니다.',
          '노트: 대강 적은 메모와 전사가 결정 사항, 할 일, 담당자가 담긴 요약이 됩니다. 편집 가능한 화자 라벨과 타임스탬프가 유지되며 템플릿, 폴더, 전체 텍스트 검색이 있습니다.',
          '질문: 한 회의 또는 여러 회의에 대해 질문하면 인용이 달린 답을 받습니다.',
          '노트 모델: 내려받은 로컬 모델 또는 내 API 계정을 쓰는 외부 제공업체입니다. 개인정보 처리방침은 로컬 모델로 Qwen, Llama, Gemma, localhost의 Ollama를, 제공업체로 Anthropic, OpenAI, xAI, Google Gemini를 언급합니다.',
          'Bark: Apple Silicon Mac에서 단축키를 누르면 사용 중인 앱에 입력하는 받아쓰기가 시작됩니다. 켜기 전에는 꺼져 있으며, 선택형 "내 목소리만" 모드, 가벼운 또는 전체 텍스트 정리, 개인 사전이 있습니다.',
          '에이전트: 선택형 읽기 전용 로컬 MCP 서버로 호환되는 AI 도구가 노트와 전사를 검색할 수 있습니다. 호스팅형 MCP 옵션은 Sync 사본을 읽습니다.',
          'Sync와 공유: 기기 간 동기화, 웹 라이브러리, 읽기 전용 공유 링크, 팀 워크스페이스를 제공하는 선택형 유료 Sync가 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 데이터 흐름',
        content: [
          '**제조사에 따르면 녹음, 전사, 저장은 내 컴퓨터에서 이루어지며, 데이터는 선택형 클라우드 기능을 켜거나 외부 AI 제공업체를 고를 때만 컴퓨터를 떠납니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았으므로 이를 확인할 수 없습니다.**',
          '2026년 10월 29일부터 시행되는 개인정보 처리방침은 DoodleNote가 계정 없이 기기에서 회의를 녹음, 전사, 저장, 검색, 요약할 수 있고 Sync는 회의 오디오를 업로드하지 않는다고 밝힙니다. 제조사는 개인정보를 판매하지 않으며 회의 내용을 광고에 쓰지 않는다고 합니다.',
          '외부 AI 제공업체를 고르면 회의 제목, 전사, 노트, 화자 라벨, 질문, 관련 대화 기록이 해당 제공업체로 전송될 수 있지만 노트 생성을 위해 회의 오디오는 전송되지 않는다고 방침은 설명합니다. 로컬 모델과 Ollama는 DoodleNote가 그 내용을 받을 필요가 없습니다. Sync를 켜면 노트, 전사, 첨부 파일이 제조사의 호스팅 서비스로 업로드되며, 방침에 따르면 이 서비스는 Vercel, Neon, Stripe 같은 업체를 사용합니다. 활성화된 공개 공유 링크를 가진 사람은 링크가 만료되거나 취소될 때까지 공유된 내용을 열 수 있습니다.',
          '제조사에 따르면 코드는 MIT 라이선스로 공개되어 있어 데이터 흐름을 감사할 수 있고, 취약점은 GitHub의 비공개 절차로 신고합니다. 제조사의 이용약관은 녹음 동의에 대한 책임을 사용자에게 둡니다. PromptQuorum은 이 중 어느 것도 감사하지 않았습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합',
        content: [
          '**DoodleNote는 봇 없는 회의록을 원하고, 젊고 빠르게 바뀌는 앱을 받아들일 수 있는 분께 맞습니다.**',
        ],
        items: [
          '통화가 많고 제조사 설명대로 전사와 요약을 자기 컴퓨터에 보관하고 싶은 Apple Silicon Mac 사용자.',
          '어떤 앱에서든 받아쓰기도 하고 싶은 Mac 사용자. Bark가 같은 설치에 포함됩니다.',
          '로컬 노트 모델과 내 API 계정 중에서 고르고 싶은 독자.',
          '코드와 라이선스가 공개된 프로젝트를 선호하는 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        content: [
          '**DoodleNote는 맞지 않는 상황이 있으며, 확인하지 못한 세부 사항도 여럿 있습니다.**',
        ],
        items: [
          '맞지 않음: Intel Mac 사용자. 릴리스에는 Apple Silicon 빌드만 있습니다.',
          '맞지 않음: Linux 사용자. Linux 빌드는 올라와 있지 않습니다.',
          '맞지 않음: 지금 iPhone 앱이 필요한 사람. README는 개발 중이라고 적습니다.',
          '맞지 않음: 코드 서명된 Windows 설치 프로그램이 필요한 사람. 제조사는 Windows 빌드를 서명되지 않은 베타라고 합니다.',
          '미확인: 전사 정확도, 화자 라벨, 받아쓰기 품질, 속도, 어떤 모델이 만든 노트의 품질. PromptQuorum은 앱을 실행하지 않았습니다.',
          '미확인: 오디오가 내 컴퓨터에 남고 Sync가 녹음을 업로드하지 않는다는 제조사의 설명. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          '미확인: 특정 로컬 모델에 필요한 메모리 양과 내 기기에 어떤 로컬 모델이 제공되는지.',
          '미확인: 회사가 어느 나라에 있는지. 개인정보 처리방침과 이용약관은 Onyx Dev Labs를 밝히지만 주소는 없으며, PromptQuorum은 사업자 정보 고지 페이지를 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote와 대안 비교',
        itemHeadings: true,
        content: [
          '**DoodleNote는 회의록 도구 및 받아쓰기 앱과 기능이 겹치지만, PromptQuorum은 직접 비교해 보지 않았습니다.** 아래 도구는 디렉터리에 있으며 각자의 리뷰를 바탕으로 설명합니다.',
        ],
        columns: ['도구', '출처에 기재된 내용'],
        rows: [
          { '도구': 'DoodleNote', '출처에 기재된 내용': 'MIT, Mac/Windows 베타, 회의록과 받아쓰기' },
          { '도구': '[Minutes](/ko/power-local-llm/minutes-review)', '출처에 기재된 내용': 'MIT, Mac/Windows/Linux, 에이전트용 Markdown 메모리' },
          { '도구': '[Anarlog](/ko/power-local-llm/anarlog-review)', '출처에 기재된 내용': 'MIT, Mac/Windows/Linux, 봇 없는 회의 노트' },
          { '도구': '[Meetily](/ko/power-local-llm/meetily-review)', '출처에 기재된 내용': 'MIT, Mac/Windows, 회의록' },
          { '도구': '[Amical](/ko/power-local-llm/amical-review)', '출처에 기재된 내용': 'MIT, Mac/Windows, 받아쓰기' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'DoodleNote를 쓰려면 계정이 필요합니까?',
            a: '제조사에 따르면 로컬 앱은 DoodleNote 계정이 필요 없습니다. 선택형 Sync 서비스에는 계정이 필요하고, 외부 AI 제공업체에는 해당 업체의 API 계정이 필요합니다. 웹사이트는 내려받기 전에 이메일 주소를 요구합니다.',
          },
          {
            q: 'DoodleNote는 내 컴퓨터에서 전사합니까, 클라우드에서 전사합니까?',
            a: '제조사에 따르면 전사는 내 컴퓨터에서 실행됩니다. Apple Silicon에서는 Swift 엔진, Windows에서는 함께 제공되는 로컬 음성 엔진을 씁니다. 설정 중에 음성 모델을 내려받습니다. PromptQuorum은 정확도를 테스트하거나 속도를 측정하지 않았습니다.',
          },
          {
            q: '어떤 AI가 노트를 작성합니까?',
            a: '설정에서 고릅니다. 제조사에 따르면 내려받은 로컬 모델(개인정보 처리방침은 Qwen, Llama, Gemma와 localhost의 Ollama를 언급합니다)은 내용을 내 컴퓨터에 두고, 내 API 키를 쓰는 외부 제공업체(방침에 따르면 Anthropic, OpenAI, xAI 또는 Google Gemini)는 요청 내용을 받습니다. PromptQuorum은 어떤 모델도 테스트하지 않았습니다.',
          },
          {
            q: 'DoodleNote는 무료입니까?',
            a: '제조사에 따르면 로컬 앱은 무료이고 계정이 필요 없으며 회의 횟수 제한이 없고, 선택형 호스팅 Sync는 사용자당 월 10달러입니다. 코드는 MIT 라이선스이지만 이름과 마스코트는 보유된 상표입니다. README에 따르면 로컬 모델과 라이브러리는 각자의 라이선스를 유지합니다. 외부 AI 제공업체는 해당 업체가 요금을 청구합니다. PromptQuorum은 이를 위해 가격 페이지와 README를 읽었습니다.',
          },
          {
            q: 'DoodleNote는 어떤 플랫폼에서 실행됩니까?',
            a: '제조사에 따르면 Apple Silicon의 macOS(macOS 14 이상)를 지원하며, Windows 10·11(64비트)은 서명되지 않은 설치 프로그램의 베타입니다. README는 iPhone 앱을 개발 중으로, Bark 받아쓰기를 Mac 전용으로 적습니다. PromptQuorum은 설치 프로그램을 실행하지 않았습니다.',
          },
          {
            q: 'Bark란 무엇입니까?',
            a: '제조사에 따르면 Bark는 Apple Silicon Mac에 포함된 받아쓰기 기능으로, 단축키를 누르고 말하면 사용 중인 앱에 말이 입력됩니다. 제조사는 음성 인식이 Mac에서 이루어지고 오디오는 보관되지 않으며 설정에서 켜기 전에는 Bark가 꺼져 있다고 밝힙니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'Sync를 켜면 컴퓨터에서 무엇이 나갑니까?',
            a: '개인정보 처리방침에 따르면 Sync는 선택한 회의 내용, 즉 제목, 노트, 전사, 화자 라벨, 폴더, 첨부 파일을 업로드하지만 녹음 오디오는 업로드하지 않습니다. 공유 링크는 만료되거나 취소될 때까지 링크를 가진 누구나 열 수 있습니다. PromptQuorum은 트래픽을 검사하지 않았습니다.',
          },
          {
            q: '녹음한다는 사실을 상대방에게 알려야 합니까?',
            a: '본인과 다른 참가자가 어디에 있는지에 따라 다르며, 통화 녹음에 동의를 요구하는 곳이 많습니다. 제조사의 이용약관은 필요한 동의를 얻을 책임이 사용자에게 있다고 밝힙니다. 본인에게 적용되는 규칙을 확인하십시오. 이는 법률 자문이 아닙니다.',
          },
          {
            q: 'AI 어시스턴트가 내 노트를 읽을 수 있습니까?',
            a: '제조사에 따르면 선택형 읽기 전용 로컬 MCP 서버로 호환되는 어시스턴트가 노트와 전사를 검색할 수 있고, 호스팅 옵션은 Sync 사본을 읽습니다. 제조사는 연결한 어시스턴트가 읽은 내용을 자기 제공업체로 보낼 수 있다고 덧붙입니다. PromptQuorum은 어떤 클라이언트도 테스트하지 않았습니다.',
          },
          {
            q: '소스 코드는 어디에 있고 얼마나 자주 업데이트됩니까?',
            a: '소스 코드는 [GitHub 저장소](https://github.com/Onyx-Dev-Labs/doodle-note)에 MIT 라이선스로 공개되어 있습니다. 버전 1.0.2는 2026년 12월 21일에 출시되었고, 변경 내역에는 1.0.0이 11월 9일, 1.0.1이 11월 12일, 1.0.2가 12월 21일로 올라와 있습니다. 릴리스가 이렇게 잦으므로 여기서 설명한 기능은 이미 바뀌었을 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: [
          '**봇 없는 회의록을 Apple Silicon Mac에서 쓰고 싶고 로컬 노트 모델이나 내 API 계정 중에서 고르고 싶다면 DoodleNote는 살펴볼 만합니다.**',
          '서류상으로는 많은 것을 다루며 활발히 개발되고 있습니다. 버전 1.0.2는 2026년 12월 21일에 나왔고, 제조사에 따르면 오디오는 내 컴퓨터에 남으며 Sync와 외부 제공업체는 선택적 예외입니다. 코드와 라이선스는 공개되어 있습니다.',
          '단점도 분명합니다. 저장소는 2026년 7월에 만들어졌고, Windows는 서명되지 않은 베타이며, Intel Mac과 Linux는 지원되지 않고, iPhone 앱은 출시되지 않았으며, 회사 주소나 사업자 정보 고지를 찾지 못했고, PromptQuorum은 어느 것도 테스트하지 않았습니다. 의존하기 전에 동의를 받은 짧은 녹음으로 먼저 써 보십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[DoodleNote 웹사이트](https://www.doodlenote.ai) — 기능, 플랫폼, 내려받기. 2026년 12월 24일 확인.',
          '[가격 페이지](https://www.doodlenote.ai/pricing) — 요금제와 라이선스에 관한 제조사 설명. 2026년 12월 24일 확인.',
          '[개인정보 처리방침](https://www.doodlenote.ai/privacy) — 데이터에 관한 제조사 설명(2026년 10월 29일 시행). 2026년 12월 24일 확인.',
          '[이용약관](https://www.doodlenote.ai/terms) — 라이선스, 결제, 녹음 책임. 2026년 12월 24일 확인.',
          '[변경 내역](https://www.doodlenote.ai/changelog) — 1.0.2까지의 릴리스 노트. 2026년 12월 24일 확인.',
          '[도움말과 안내서](https://www.doodlenote.ai/help) — 설치, 노트 모델, 로컬에 남는 것, 에이전트 접근. 2026년 12월 24일 확인.',
          '[GitHub 저장소](https://github.com/Onyx-Dev-Labs/doodle-note) — 라이선스, README, 보안 정책. 2026년 12월 24일 확인.',
          '[GitHub 릴리스](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — 릴리스 날짜와 macOS 파일. 2026년 12월 24일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 합성, 음성 인식, 음성 에이전트를 나란히 비교합니다.',
          '[Minutes 리뷰](/ko/power-local-llm/minutes-review) — 회의와 받아쓰기를 Markdown 파일로 남기는 메모리.',
          '[Anarlog 리뷰](/ko/power-local-llm/anarlog-review) — 봇 없는 오픈소스 회의 노트.',
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — Mac과 Windows용 오픈소스 회의록 도구.',
          '[Amical 리뷰](/ko/power-local-llm/amical-review) — Mac과 Windows용 오픈소스 받아쓰기.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-24',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-06-24',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/doodlenote-review-hero-ar.webp',
    title: 'مراجعة DoodleNote: محاضر اجتماعات محلية أولًا وإملاء Bark لأجهزة Mac وWindows',
    seoTitle: 'مراجعة DoodleNote: محاضر اجتماعات محلية وإملاء',
    intro:
      'DoodleNote 1.0.2 تطبيق سطح مكتب برخصة MIT من Onyx Dev Labs يسجّل الاجتماعات على حاسوبك، وينسخها نصيًا على الجهاز نفسه، ثم يحوّل النص المنسوخ وملاحظاتك المقتضبة إلى ملخص. بحسب الشركة المصنِّعة، لا يحتاج التطبيق المحلي إلى حساب ولا يضع حدًا لعدد الاجتماعات؛ وتأتي الملاحظات من نموذج محلي محمَّل أو من مفتاح API تقدّمه أنت، وتبلغ كلفة خدمة Sync الاختيارية 10 دولارات أمريكية لكل مستخدم شهريًا. وتكتب ميزة الإملاء Bark النص في أي تطبيق على Mac. تستند هذه المراجعة إلى الموقع الرسمي وسياسة الخصوصية وشروط الخدمة ومستودع GitHub وإصداراته، وقد قُرئت في 24 ديسمبر 2026. لم تختبر PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'DoodleNote تطبيق MIT ينسخ الاجتماعات على الجهاز ويكتب الملاحظات بنموذج محلي أو مفتاح API؛ وSync بحسب الشركة 10 دولارات شهريًا. دون اختبار.',
    twitterDescription:
      'DoodleNote: تطبيق محاضر اجتماعات برخصة MIT لأجهزة Mac وWindows، بنسخ نصي على الجهاز وملاحظات بنموذج محلي أو بمفتاحك وإملاء Bark. بحسب الشركة؛ دون اختبار.',
    audience:
      'من لديهم مكالمات كثيرة ويريدون محاضر دون روبوت اجتماعات، ومستخدمو Mac الذين يريدون الإملاء في أي تطبيق، والقراء الذين يفضّلون تطبيقًا شيفرته معلنة ويمكن لنموذج محلي أن يكتب ملاحظاته',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة DoodleNote',
    targetKeywords: [
      'مراجعة DoodleNote',
      'تطبيق محاضر اجتماعات محلي',
      'نسخ نصي للاجتماعات دون روبوت',
      'محاضر اجتماعات على الجهاز Mac',
      'تطبيق مفتوح المصدر لتدوين الاجتماعات',
      'إملاء Bark على Mac',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**DoodleNote تطبيق سطح مكتب برخصة MIT يسجّل الاجتماعات وينسخها نصيًا على الجهاز ويكتب الملاحظات بنموذج محلي أو بمفتاح API الخاص بك.** بحسب الشركة المصنِّعة (قُرئ في 24 ديسمبر 2026) لا يحتاج التطبيق المحلي إلى حساب؛ وSync اختياري بكلفة 10 دولارات أمريكية لكل مستخدم شهريًا. لم تختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو DoodleNote ولمن هو؟',
        answer:
          'DoodleNote تطبيق لمحاضر الاجتماعات تطوّره Onyx Dev Labs علنًا على GitHub. يناسب من يريدون تسجيل المكالمات دون روبوت في الاجتماع، والاحتفاظ بالنصوص المنسوخة على حاسوبهم، وكتابة الملاحظات بنموذج محلي كما تصف الشركة، أو بحساب API خاص بهم.',
        bullets: [
          'برخصة MIT؛ المنصة المدعومة هي macOS (معالج Apple Silicon ونظام macOS 14 أو أحدث)، وWindows 10 و11 نسخة تجريبية بمثبّت غير موقَّع؛ وتطبيق iPhone مدرج قيد التطوير.',
          'يجري التسجيل من جانبك من المكالمة دون انضمام أي روبوت؛ وبحسب الشركة يُنسخ الصوت نصيًا على حاسوبك ولا يرفع Sync التسجيلات.',
          'يمكن أن تأتي الملاحظات من نموذج محلي محمَّل أو من مزوّد خارجي بمفتاح API الخاص بك؛ وفي الحالة الثانية يذهب محتوى النص المنسوخ إلى ذلك المزوّد.',
          'Bark، الإملاء المدمج لأجهزة Mac بمعالج Apple Silicon، يكتب الكلام المنطوق في أي تطبيق؛ وبحسب الشركة يُتعرَّف على الكلام على جهاز Mac ولا يُحتفظ بالصوت.',
          'صدر الإصدار 1.0.2 في 21 ديسمبر 2026، وهو اليوم نفسه لآخر تعديل على الشيفرة في الفرع الرئيسي (آخر تحديث من المصدر، دون تحذير من قِدم المشروع).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'نظرة عامة', anchor: 'overview' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم يمكن التحقق منه', anchor: 'who-should-not-use' },
      { label: 'البدائل', anchor: 'alternatives' },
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
            text: 'بحسب الشركة المصنِّعة، DoodleNote تطبيق سطح مكتب يضع المعالجة المحلية أولًا: يسجّل الاجتماعات دون روبوت، وينسخها نصيًا على حاسوبك، ويكتب الملاحظات بنموذج محلي محمَّل أو بمفتاح API تقدّمه أنت.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل دفتر ملاحظات يستمع من جانبك من المكالمة: تضغط تسجيل، وتدوّن بضعة أسطر، فيجمع التطبيق مدوّناتك مع نص منسوخ على الجهاز في ملخص يضم القرارات والخطوات التالية. أنت من يختار أين يُكتب الملخص: على حاسوبك بنموذج محلي، أو لدى مزوّد خارجي بمفتاحك الخاص.',
          },
        ],
        items: [
          'نزّل المثبّت من الموقع الرسمي: ملف DMG لأجهزة Mac بمعالج Apple Silicon (macOS 14 أو أحدث)، أو مثبّتًا تجريبيًا لنظام Windows 10 و11.',
          'يجري التسجيل والنسخ النصي على حاسوبك بحسب الشركة؛ ولا يحتاج التطبيق المحلي إلى حساب DoodleNote، ولا حدّ لعدد الاجتماعات بحسب الشركة.',
          'اختر نموذجًا للملاحظات من الإعدادات: نموذجًا محليًا محمَّلًا، أو مزوّدًا خارجيًا بمفتاح API الخاص بك، وفي هذه الحالة يذهب محتوى طلبك إلى ذلك المزوّد.',
          'خدمة Sync والروابط المشتركة ومساحات العمل والوصول المستضاف للوكلاء اختيارية؛ وتسعّر الشركة Sync بـ 10 دولارات أمريكية لكل مستخدم شهريًا وتقول إنه يرفع محتوى الاجتماعات دون صوت التسجيلات.',
          'لم تختبر PromptQuorum التطبيق، لذا فدقة النسخ النصي وجودة الملاحظات والادعاءات المتعلقة بالبيانات غير مُتحقَّق منها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'قد يتطلب تسجيل الآخرين موافقتهم بحسب أماكن وجودك ووجودهم. تنص شروط الشركة على أنك المسؤول عن الحصول على أي موافقة لازمة لتسجيل محادثة أو نسخها نصيًا أو تخزينها أو مشاركتها. تحقق من القواعد المنطبقة عليك قبل تسجيل مكالمة. هذه ليست استشارة قانونية.',
          },
          {
            type: 'note',
            text: 'وفق سياسة الخصوصية لدى الشركة، لا يغادر الاجتماع جهازك إلا عند تفعيل ميزة سحابية اختيارية أو توجيه التطبيق إلى مزوّد ذكاء اصطناعي خارجي؛ ومع المزوّد الخارجي قد تُرسل إليه عناوين الاجتماعات والنصوص المنسوخة والملاحظات وتسميات المتحدثين وأسئلتك. لم تفحص PromptQuorum حركة الشبكة، لذا لا تستطيع تأكيد هذه الأقوال بما يتجاوز ما تكتبه الشركة.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'نظرة عامة',
        content: [
          '**DoodleNote تطبيق محاضر اجتماعات برخصة MIT يسجّل الميكروفون والطرف الآخر من المكالمة، وينسخ نصيًا على الجهاز ويصوغ الملاحظات، لنظام macOS مع نسخة تجريبية لنظام Windows.**',
          'يُطوَّر علنًا على [github.com/Onyx-Dev-Labs/doodle-note](https://github.com/Onyx-Dev-Labs/doodle-note) وتصنعه Onyx Dev Labs التي تذكرها سياسة الخصوصية جهةً مشغِّلة. أُنشئ المستودع في يوليو 2026، وصدر الإصدار 1.0.2 في 21 ديسمبر 2026 وتغيّر الفرع الرئيسي في اليوم نفسه، لذا فآخر تحديث من المصدر هو 21 ديسمبر 2026 ولا ينطبق تحذير المشروع القديم. لم تجد PromptQuorum في صفحات الشركة عنوانًا للشركة ولا بيانًا قانونيًا ولا نصًا عن القانون الواجب التطبيق، ولذلك لا تستطيع القول في أي بلد تقع الشركة.',
          'بحسب README والموقع، يجمع DoodleNote مدوّناتك مع النص المنسوخ في ملخص يضم القرارات والمهام والمسؤولين، ويحتفظ بتسميات المتحدثين القابلة للتحرير والطوابع الزمنية، ويتيح طرح أسئلة عبر عدة اجتماعات. ويضيف مجلدات وبحثًا وقوالب للملاحظات وتنبيهات تقويم لـ Microsoft 365 وGoogle Calendar وخادم MCP اختياريًا للقراءة فقط لأدوات الذكاء الاصطناعي المتوافقة. وتشمل الحزمة Bark، ميزة إملاء لأجهزة Mac بمعالج Apple Silicon.',
          'لم تشغّل PromptQuorum التطبيق ولم تتحقق من دقة النسخ النصي ولا من تسميات المتحدثين ولا من جودة الإملاء ولا من جودة ملاحظات أي نموذج.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**تنزّل المثبّت من الموقع الرسمي الذي يطلب أولًا عنوان بريد إلكتروني؛ كما تسرد صفحة إصدارات GitHub ملفَّي DMG وZIP لنظام macOS.**',
          'يسرد إصدار v1.0.2 على GitHub ملف DMG وملف ZIP لأجهزة Mac بمعالج Apple Silicon. ويقدّم الموقع تنزيلًا لنظام macOS وتنزيلًا تجريبيًا لنظام Windows. وبحسب سياسة الخصوصية يُحفظ عند طلب التنزيل عنوان البريد والمنصة واختيارك بشأن رسائل التسويق. وبحسب سجل التغييرات لدى الشركة يحدّث التطبيق نفسه تلقائيًا.',
        ],
        columns: ['المنصة', 'الحزمة'],
        rows: [
          { 'المنصة': 'macOS (Apple Silicon)', 'الحزمة': 'DMG من الموقع أو إصدار GitHub' },
          { 'المنصة': 'Windows 10 / 11 (x64)', 'الحزمة': 'مثبّت تجريبي غير موقَّع' },
          { 'المنصة': 'iPhone / iPad', 'الحزمة': 'قيد التطوير، دون إصدار' },
          { 'المنصة': '[الشيفرة المصدرية](https://github.com/Onyx-Dev-Labs/doodle-note)', 'الحزمة': 'MIT؛ البناء عبر pnpm' },
        ],
        note: 'نزّله من [الموقع الرسمي](https://www.doodlenote.ai)؛ وتسرد [صفحة إصدارات GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases/latest) ملفات macOS. لم تشغّل PromptQuorum المثبّتات. وبحسب دليل التثبيت فإن مثبّت Windows غير موقَّع، ولذلك ينبّه SmartScreen قبل التثبيت؛ تأكد من أن المثبّت جاء من صفحة التنزيل الرسمية.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        content: [
          '**يحتاج DoodleNote إلى جهاز Mac بمعالج Apple Silicon ونظام macOS 14 أو أحدث، أو حاسوب Windows 10 أو 11 بنظام 64 بت؛ ولا تنشر المصادر المقروءة حدًا أدنى للذاكرة أو لوحدة GPU.**',
          'القائمة مأخوذة من دليل التثبيت وملف README. تُنزَّل نماذج الكلام ونماذج الملاحظات المحلية داخل التطبيق، وتعتمد النماذج المعروضة على جهازك. لم تقِس PromptQuorum استخدام الذاكرة ولا السرعة ولا مساحة القرص.',
        ],
        columns: ['البند', 'القيمة المذكورة'],
        rows: [
          { 'البند': 'macOS', 'القيمة المذكورة': 'Apple Silicon وmacOS 14 أو أحدث' },
          { 'البند': 'Windows', 'القيمة المذكورة': 'Windows 10 أو 11 بنظام 64 بت، تجريبي' },
          { 'البند': 'إملاء Bark', 'القيمة المذكورة': 'macOS بمعالج Apple Silicon فقط' },
          { 'البند': 'نموذج الملاحظات', 'القيمة المذكورة': 'نموذج محلي أو مفتاح API خاص' },
          { 'البند': 'الذاكرة وGPU', 'القيمة المذكورة': 'غير منشورة' },
        ],
        note: 'ينصح دليل التثبيت بإبقاء الاتصال بالإنترنت للمثبّت وتنزيلات النماذج الأولى، وبالتحقق من المساحة الحرة على القرص إذا فشل الإعداد. وإذا كان التوليد المحلي بطيئًا فهو يقترح إغلاق التطبيقات المستهلكة للذاكرة واختيار نموذج مدعوم أصغر متى عُرض.',
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**DoodleNote هو أولًا مسجّل وكاتب ملاحظات؛ وتحيط به ميزات إملاء Bark والأسئلة والوصول للوكلاء.** كل البنود أدناه ادعاءات من الشركة المصنِّعة مأخوذة من README والموقع وأدلة المساعدة.',
        ],
        items: [
          'التسجيل: يسجّل الميكروفون وصوت النظام للطرف الآخر على Mac وWindows، دون روبوت في المكالمة ومع تنبيهات مرتبطة بالتقويم للبدء والإيقاف.',
          'النسخ النصي: يعمل على حاسوبك؛ على Apple Silicon عبر محرك Swift مبني على FluidAudio، وعلى Windows عبر محرك كلام محلي مرفق يُتحقَّق من نموذجه بمجموع اختباري ثابت بحسب سجل التغييرات.',
          'الملاحظات: تتحول مدوّناتك والنص المنسوخ إلى ملخص يضم القرارات والمهام والمسؤولين؛ وتبقى تسميات المتحدثين القابلة للتحرير والطوابع الزمنية متاحة، مع قوالب ومجلدات وبحث نصي كامل.',
          'الأسئلة: اطرح سؤالًا عن اجتماع واحد أو عن عدة اجتماعات واحصل على إجابة مع اقتباسات.',
          'نموذج الملاحظات: نموذج محلي محمَّل، أو مزوّد خارجي بحساب API الخاص بك؛ وتذكر سياسة الخصوصية نماذج Qwen وLlama وGemma محلية، وOllama على localhost، وAnthropic وOpenAI وxAI وGoogle Gemini مزوّدين.',
          'Bark: على أجهزة Mac بمعالج Apple Silicon يبدأ اختصار لوحة المفاتيح إملاءً يكتب في التطبيق الذي تستخدمه؛ وهو معطَّل حتى تفعّله، مع وضع اختياري «صوتي فقط» وتنقية نص خفيفة أو كاملة وقاموس شخصي.',
          'الوكلاء: يتيح خادم MCP محلي اختياري للقراءة فقط لأدوات الذكاء الاصطناعي المتوافقة البحث في ملاحظاتك ونصوصك المنسوخة؛ ويقرأ خيار MCP المستضاف نسخة Sync.',
          'Sync والمشاركة: خدمة Sync مدفوعة اختيارية للأجهزة ومكتبة ويب وروابط مشاركة للقراءة فقط ومساحات عمل للفرق.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**بحسب الشركة المصنِّعة، يجري التسجيل والنسخ النصي والتخزين على حاسوبك، ولا تغادره البيانات إلا عند تفعيل ميزة سحابية اختيارية أو اختيار مزوّد ذكاء اصطناعي خارجي؛ لم تفحص PromptQuorum حركة الشبكة ولا تستطيع تأكيد ذلك.**',
          'تقول سياسة الخصوصية السارية منذ 29 أكتوبر 2026 إن DoodleNote يستطيع تسجيل الاجتماعات ونسخها نصيًا وتخزينها والبحث فيها وتلخيصها على جهازك دون حساب، وإن Sync لا يرفع صوت الاجتماعات. وتقول الشركة إنها لا تبيع المعلومات الشخصية ولا تستخدم محتوى الاجتماعات في الإعلانات.',
          'إذا اخترت مزوّد ذكاء اصطناعي خارجيًا، تقول السياسة إن عناوين الاجتماعات والنصوص المنسوخة والملاحظات وتسميات المتحدثين والأسئلة وسجل المحادثة ذا الصلة قد تُرسل إليه، بينما لا يُرسل صوت الاجتماعات لتوليد الملاحظات؛ ولا تتطلب النماذج المحلية وOllama أن يستلم DoodleNote ذلك المحتوى. وإذا فعّلت Sync فُرفعت الملاحظات والنصوص المنسوخة والمرفقات إلى الخدمة المستضافة لدى الشركة التي تستخدم بحسب السياسة مزوّدين مثل Vercel وNeon وStripe. ويستطيع من يملك رابط مشاركة عامًا مفعّلًا فتح المحتوى المشترك حتى ينتهي الرابط أو يُلغى.',
          'بحسب الشركة، الشيفرة معلنة برخصة MIT فيمكن تدقيق تدفق البيانات، وتُبلَّغ الثغرات عبر مسار خاص في GitHub. وتضع شروط الشركة مسؤولية موافقة التسجيل عليك. لم تدقّق PromptQuorum أيًّا من ذلك.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        content: [
          '**يناسب DoodleNote من يريدون محاضر اجتماعات دون روبوت ولا يزعجهم تطبيق حديث يتغير بسرعة.**',
        ],
        items: [
          'أصحاب أجهزة Mac بمعالج Apple Silicon ممن لديهم مكالمات كثيرة ويريدون الاحتفاظ بالنصوص والملخصات على حاسوبهم كما تصف الشركة.',
          'مستخدمو Mac الذين يريدون أيضًا الإملاء في أي تطبيق، وهو ما يضيفه Bark في التثبيت نفسه.',
          'القراء الذين يريدون الاختيار بين نموذج ملاحظات محلي وحساب API خاص بهم.',
          'المستخدمون الذين يفضّلون مشروعًا شيفرته ورخصته معلنتان.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم يمكن التحقق منه',
        content: [
          '**لا يناسب DoodleNote بعض الحالات، وتبقى تفاصيل عدة دون تحقق.**',
        ],
        items: [
          'لا يناسب: مستخدمو Mac بمعالج Intel؛ فالإصدار يسرد إصدارات Apple Silicon فقط.',
          'لا يناسب: مستخدمو Linux، إذ لا يُدرج أي إصدار لـ Linux.',
          'لا يناسب: من يحتاج اليوم إلى تطبيق iPhone؛ فملف README يدرجه قيد التطوير.',
          'لا يناسب: من يحتاج إلى مثبّت Windows موقَّع بالشيفرة؛ فالشركة تصف إصدار Windows بأنه نسخة تجريبية غير موقَّعة.',
          'غير متحقق منه: دقة النسخ النصي وتسميات المتحدثين وجودة الإملاء والسرعة وجودة ملاحظات أي نموذج. لم تشغّل PromptQuorum التطبيق.',
          'غير متحقق منه: قول الشركة إن الصوت يبقى على حاسوبك وإن Sync لا يرفع التسجيلات؛ فلم تفحص PromptQuorum حركة الشبكة.',
          'غير متحقق منه: مقدار الذاكرة الذي يحتاجه نموذج محلي بعينه، وأي النماذج المحلية تُعرض على جهازك.',
          'غير متحقق منه: في أي بلد تقع الشركة. تذكر سياسة الخصوصية والشروط اسم Onyx Dev Labs دون عنوان، ولم تجد PromptQuorum بيانًا قانونيًا للشركة.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'DoodleNote مقابل البدائل',
        itemHeadings: true,
        content: [
          '**يتقاطع DoodleNote مع أدوات محاضر الاجتماعات وتطبيقات الإملاء؛ ولم تقارنه PromptQuorum بها عمليًا.** الأدوات التالية موجودة في الدليل وتُوصف بحسب مراجعاتها الخاصة.',
        ],
        columns: ['الأداة', 'المذكور في المصادر'],
        rows: [
          { 'الأداة': 'DoodleNote', 'المذكور في المصادر': 'MIT؛ Mac/Windows تجريبي؛ محاضر وإملاء' },
          { 'الأداة': '[Minutes](/ar/power-local-llm/minutes-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows/Linux؛ ذاكرة Markdown للوكلاء' },
          { 'الأداة': '[Anarlog](/ar/power-local-llm/anarlog-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows/Linux؛ دفتر اجتماعات دون روبوت' },
          { 'الأداة': '[Meetily](/ar/power-local-llm/meetily-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows؛ محاضر اجتماعات' },
          { 'الأداة': '[Amical](/ar/power-local-llm/amical-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows؛ إملاء' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى حساب لاستخدام DoodleNote؟',
            a: 'بحسب الشركة المصنِّعة، لا يحتاج التطبيق المحلي إلى حساب DoodleNote. الحساب لازم لخدمة Sync الاختيارية، ويتطلب المزوّد الخارجي حساب API خاصًا به. ويطلب الموقع عنوان بريد إلكتروني قبل التنزيل.',
          },
          {
            q: 'هل ينسخ DoodleNote نصيًا على حاسوبي أم في السحابة؟',
            a: 'بحسب الشركة، يجري النسخ النصي على حاسوبك: بمحرك Swift على Apple Silicon ومحرك كلام محلي مرفق على Windows. وينزّل الإعداد نماذج الكلام. لم تختبر PromptQuorum الدقة ولم تقِس السرعة.',
          },
          {
            q: 'أي ذكاء اصطناعي يكتب الملاحظات؟',
            a: 'تختار ذلك من الإعدادات. بحسب الشركة، يُبقي النموذج المحلي المحمَّل (تذكر سياسة الخصوصية Qwen وLlama وGemma وOllama على localhost) المحتوى على حاسوبك، بينما يستلم المزوّد الخارجي بمفتاح API الخاص بك (Anthropic أو OpenAI أو xAI أو Google Gemini بحسب السياسة) محتوى الطلب. لم تختبر PromptQuorum أي نموذج.',
          },
          {
            q: 'هل DoodleNote مجاني؟',
            a: 'بحسب الشركة المصنِّعة، التطبيق المحلي مجاني ولا يحتاج إلى حساب ولا يحدّ عدد الاجتماعات، وتبلغ كلفة Sync المستضاف الاختياري 10 دولارات أمريكية لكل مستخدم شهريًا. الشيفرة برخصة MIT، أما الاسم والتميمة فعلامتان تجاريتان محفوظتان. وبحسب README تحتفظ النماذج المحلية والمكتبات برخصها الخاصة. ويحاسب المزوّد الخارجي للذكاء الاصطناعي بنفسه. قرأت PromptQuorum صفحة الأسعار وملف README لهذا الغرض.',
          },
          {
            q: 'على أي منصات يعمل DoodleNote؟',
            a: 'بحسب الشركة، يُدعم macOS على Apple Silicon (macOS 14 أو أحدث)، وWindows 10 و11 (64 بت) نسخة تجريبية بمثبّت غير موقَّع. ويدرج README تطبيق iPhone قيد التطوير وإملاء Bark حصريًا لـ Mac. لم تشغّل PromptQuorum المثبّتات.',
          },
          {
            q: 'ما هو Bark؟',
            a: 'بحسب الشركة، Bark ميزة إملاء مضمَّنة لأجهزة Mac بمعالج Apple Silicon: تضغط اختصارًا وتتكلم فتُكتب كلماتك في التطبيق الذي تستخدمه. وتقول الشركة إن الكلام يُتعرَّف عليه على جهاز Mac ولا يُحتفظ بالصوت، وإن Bark يبقى معطَّلًا حتى تفعّله من الإعدادات. لم تختبره PromptQuorum.',
          },
          {
            q: 'ما الذي يغادر حاسوبي إذا فعّلت Sync؟',
            a: 'بحسب سياسة الخصوصية، يرفع Sync محتوى الاجتماعات الذي تختاره، مثل العناوين والملاحظات والنصوص المنسوخة وتسميات المتحدثين والمجلدات والمرفقات، دون صوت التسجيلات. ويستطيع أي شخص يملك رابط المشاركة فتحه حتى ينتهي أو يُلغى. لم تفحص PromptQuorum حركة الشبكة.',
          },
          {
            q: 'هل يجب أن أخبر الناس بأنني أسجّلهم؟',
            a: 'يعتمد ذلك على أماكن وجودك ووجود المشاركين الآخرين، وتشترط أماكن كثيرة الموافقة على تسجيل المكالمة. وتنص شروط الشركة على أنك المسؤول عن أي موافقة مطلوبة. تحقق من القواعد المنطبقة عليك؛ هذه ليست استشارة قانونية.',
          },
          {
            q: 'هل يستطيع مساعد ذكاء اصطناعي قراءة ملاحظاتي؟',
            a: 'بحسب الشركة، يتيح خادم MCP محلي اختياري للقراءة فقط للمساعدين المتوافقين البحث في ملاحظاتك ونصوصك المنسوخة، ويقرأ الخيار المستضاف نسخة Sync. وتضيف الشركة أن المساعد الذي تربطه قد يرسل ما يقرؤه إلى مزوّده الخاص. لم تختبر PromptQuorum أي عميل.',
          },
          {
            q: 'أين الشيفرة المصدرية وكم مرة تُحدَّث؟',
            a: 'الشيفرة المصدرية معلنة برخصة MIT في [مستودع GitHub](https://github.com/Onyx-Dev-Labs/doodle-note). صدر الإصدار 1.0.2 في 21 ديسمبر 2026، ويسرد سجل التغييرات الإصدار 1.0.0 في 9 نوفمبر و1.0.1 في 12 نوفمبر و1.0.2 في 21 ديسمبر 2026. ومع إصدارات بهذه الوتيرة قد تكون الميزات الموصوفة هنا قد تغيّرت.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**يستحق DoodleNote نظرة إن أردت محاضر اجتماعات دون روبوت على جهاز Mac بمعالج Apple Silicon، مع خيار نموذج ملاحظات محلي أو حساب API خاص بك.**',
          'على الورق يغطي الكثير ويُطوَّر بنشاط: صدر الإصدار 1.0.2 في 21 ديسمبر 2026، وبحسب الشركة يبقى الصوت على حاسوبك مع Sync والمزوّدين الخارجيين استثناءين اختياريين. والشيفرة والرخصة معلنتان.',
          'والمقايضات حقيقية أيضًا: أُنشئ المستودع في يوليو 2026، وWindows نسخة تجريبية غير موقَّعة، وأجهزة Intel Mac وLinux غير مشمولة، وتطبيق iPhone لم يصدر، ولم يُعثر على عنوان للشركة ولا بيان قانوني، ولم تختبر PromptQuorum شيئًا من ذلك. جرّبه على تسجيل قصير بموافقة الجميع قبل الاعتماد عليه.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع DoodleNote](https://www.doodlenote.ai) — الميزات والمنصات والتنزيلات، قُرئ في 24 ديسمبر 2026.',
          '[صفحة الأسعار](https://www.doodlenote.ai/pricing) — أقوال الشركة عن الباقة والرخصة، قُرئت في 24 ديسمبر 2026.',
          '[سياسة الخصوصية](https://www.doodlenote.ai/privacy) — أقوال الشركة عن البيانات (سارية منذ 29 أكتوبر 2026)، قُرئت في 24 ديسمبر 2026.',
          '[شروط الخدمة](https://www.doodlenote.ai/terms) — الرخصة والفوترة ومسؤولية التسجيل، قُرئت في 24 ديسمبر 2026.',
          '[سجل التغييرات](https://www.doodlenote.ai/changelog) — ملاحظات الإصدارات حتى 1.0.2، قُرئ في 24 ديسمبر 2026.',
          '[المساعدة والأدلة](https://www.doodlenote.ai/help) — التثبيت ونموذج الملاحظات وما يبقى محليًا والوصول للوكلاء، قُرئت في 24 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/Onyx-Dev-Labs/doodle-note) — الرخصة وملف README وسياسة الأمان، قُرئ في 24 ديسمبر 2026.',
          '[إصدارات GitHub](https://github.com/Onyx-Dev-Labs/doodle-note/releases) — تواريخ الإصدارات وملفات macOS، قُرئت في 24 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مقارنة أدوات الصوت والكلام المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — تحويل النص إلى كلام وتحويل الكلام إلى نص ووكلاء الصوت جنبًا إلى جنب.',
          '[مراجعة Minutes](/ar/power-local-llm/minutes-review) — ذاكرة للاجتماعات والإملاء تُحفظ كملفات Markdown.',
          '[مراجعة Anarlog](/ar/power-local-llm/anarlog-review) — دفتر اجتماعات مفتوح المصدر دون روبوت.',
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review) — أداة مفتوحة المصدر لمحاضر الاجتماعات على Mac وWindows.',
          '[مراجعة Amical](/ar/power-local-llm/amical-review) — إملاء مفتوح المصدر لأجهزة Mac وWindows.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
}
