import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-notes-apps-for-mac/de'
import { copy as fr } from './best-local-ai-notes-apps-for-mac/fr'
import { copy as ja } from './best-local-ai-notes-apps-for-mac/ja'
import { copy as zh } from './best-local-ai-notes-apps-for-mac/zh'
import { copy as es } from './best-local-ai-notes-apps-for-mac/es'
import { copy as pt } from './best-local-ai-notes-apps-for-mac/pt'
import { copy as ar } from './best-local-ai-notes-apps-for-mac/ar'
import { copy as ko } from './best-local-ai-notes-apps-for-mac/ko'

// Sub-list of best-local-ai-notes-apps (wave 3): "which local AI notes app should I pick on a Mac?"
// Picks chosen for the Mac: macOS version, install route (Mac App Store, DMG, Homebrew, Obsidian community plugins), whether the app brings a model or needs a provider, how AI edits to notes are approved.
// Each pick was checked on the maker's own page, README or documentation on 2026-12-26. The parent list's order and sentences are not reused.
// Not picks: Logseq (the Mac app has no built-in AI, only an optional MCP server), Copilot for Obsidian (its README now describes agents), AFFiNE and Kuku (their AI chat calls cloud providers),
// Tolaria (its README names coding agents, not local models), Atomic (cloud provider by default; the Mac app is one client of a server), NoteGen and QOwnNotes (local-model support not stated on the pages read).
// The iPhone and Android sub-lists were NOT written: fewer than 8 apps document local AI on those phones (see the run report).
export const en: ListCopy = {
  title: 'Best Local AI Notes Apps for Mac: 8 Picks for Notes, Vaults and Journals',
  seoTitle: 'Best Local AI Notes Apps for Mac: 8 Picks to Try',
  metaDescription: 'Eight Mac notes apps that use local AI: Local AI Notes, SoloMD, Knovum, Markra, Trilium and more. macOS version, install route, price and licence per app.',
  twitterDescription: 'Which local AI notes app should you pick on a Mac? Eight picks by macOS version, install route and model setup, with price and licence from the app records.',
  intro: 'Eight apps cover the main ways to add local AI to your notes on a Mac: {app:local-ai-notes}, {app:solomd}, {app:knovum}, {app:smart-second-brain}, {app:markra}, {app:hillnote}, {app:trilium-notes} and {app:ultrajournal}. This list is for the Mac; the choice across plugins, servers and devices is on the [local AI notes list](/power-local-llm/best-local-ai-notes-apps), and the steps for running Ollama inside Obsidian are in [Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged notes and integrations.',
  audience: 'Mac users who keep notes, Markdown files or a journal and want the AI to run on their own Mac rather than in a cloud service',
  readTime: '8 min read',
  primaryTerm: 'local AI notes apps for Mac',
  targetKeywords: ['local ai notes app mac', 'ai note taking app mac offline', 'private ai notes app mac', 'markdown notes app mac ollama', 'best ai notes app for mac', 'obsidian alternative mac local ai', 'on-device ai notes mac', 'note taking app mac local llm'],
  leadAnswerBlock: '**If your Mac runs macOS 26, start with Local AI Notes: a free Mac App Store app whose maker says its models run on the Mac. On an older macOS, pick SoloMD (free, MIT, from macOS 10.15) or Knovum (free, MIT, from macOS 14).**',
  quickAnswer: {
    question: 'What is the best local AI notes app for Mac?',
    answer: 'It depends on your macOS version and on whether you want a model included. Local AI Notes is the free pick with models on the Mac but needs macOS 26, SoloMD works on older macOS versions with a local model server you run, Knovum keeps notes, PDFs and recordings in one library, and Smart Second Brain suits an Obsidian vault.',
    bullets: [
      'macOS 26 and a model included: Local AI Notes (free, Mac App Store). An older macOS: SoloMD (free, MIT, plain Markdown files).',
      'Notes, PDFs and recordings with cited answers: Knovum (free, MIT, macOS 14 or later, Intel or Apple silicon).',
      'An existing Obsidian vault: Smart Second Brain (free, MIT) with Ollama, LM Studio or oMLX.',
      'AI edits you approve before they land: Markra or Trilium Notes (both free, AGPL-3.0).',
      'A free plan with Ollama and Apple Intelligence: Hillnote. A journal with on-device chat: UltraJournal.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Mac notes apps are picked by macOS version, install route and model setup, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI notes app on a Mac either brings its own model or connects to a model app you run, such as Ollama. “Local” means the model runs on your own Mac, but several of these apps also allow cloud providers, so check the Runs column and each pick’s line. Where your notes are stored is a separate question from where the AI reads them.',
    items: [
      'A model included, from the Mac App Store: {app:local-ai-notes} (macOS 26 or later) and {app:ultrajournal} (a journal, macOS 14 or later).',
      'Free Markdown and library apps that use a provider you set up: {app:solomd} (macOS 10.15 or later), {app:knovum} (macOS 14 or later) and {app:markra} (Homebrew).',
      'Inside Obsidian: {app:smart-second-brain}, with Ollama, LM Studio or oMLX as the local providers.',
      'A workspace with a free plan: {app:hillnote}. A notes tree you can also host on a server: {app:trilium-notes}.',
      'The choice across all devices, plugins and servers has its own page: the [local AI notes list](/power-local-llm/best-local-ai-notes-apps).',
    ],
  },
  which: {
    title: 'Pick by macOS Version First, Then by Whether You Want a Model Included',
    text: '**Check your macOS version first, then choose whether the app should bring its own model or use one you run.** The [local AI notes list](/power-local-llm/best-local-ai-notes-apps) covers other devices and servers; each line below names the Mac app to try first.',
    items: [
      '**You run macOS 26 and want notes with the model included:** {app:local-ai-notes}. **An older macOS, or an Intel Mac:** {app:solomd}, whose README lists one universal build from macOS 10.15.',
      '**Notes, PDFs and recordings in one library, with answers that cite the page or timestamp:** {app:knovum}.',
      '**Your notes are already in Obsidian:** {app:smart-second-brain} for search, a topic graph and an agent, or {app:smart-connections} to find related notes by meaning (its [README](https://github.com/brianpetro/obsidian-smart-connections) says embeddings are created locally by default).',
      '**You want to approve every AI edit:** {app:markra}, which keeps AI edits as previews, or {app:trilium-notes} in its default permission mode.',
      '**A workspace with a free plan, Ollama and Apple Intelligence:** {app:hillnote}. **A journal with on-device chat:** {app:ultrajournal}.',
      '**Another job on the Mac:** the [meeting notes list](/power-local-llm/best-local-ai-meeting-notes-apps), the [local search list](/power-local-llm/best-local-ai-search-apps), [chat with your documents](/power-local-llm/local-ai-app-with-built-in-rag) and the [writing list](/power-local-llm/best-local-ai-writing-apps).',
    ],
  },
  picks: [
    {
      slug: 'local-ai-notes',
      role: 'Free Mac App Store Notes App With Models on the Mac',
      bestFor: 'macOS 26, model included, no account',
      why: '**Local AI Notes is a free notes app from the Mac App Store that, per its maker, runs its AI on the device and needs no account.** According to [its website](https://local-ai-notes.app) it needs macOS 26 or later, bundles a small model for clusters and search by meaning, and offers an optional Smart Mode model that downloads only when you start it; the maker says the app goes online only for that download, apart from an Apple speech language pack the system may fetch once. On the Mac it adds a Quick Access shortcut, a full menu bar and drag-and-drop of files onto the library.',
      skip: 'Skip it if you want the same notes on a Mac and an iPhone: the site says there is no sync, so you export a file and import it on the other device. Its interface text is English, and locked notes are not separate encryption, since the site recommends FileVault. Its [terms](https://local-ai-notes.app/terms-of-use) say the LFM2.5 model needs a licence from Liquid AI above an annual revenue threshold, and its on-device claims come from the maker, not from an audit.',
    },
    {
      slug: 'solomd',
      role: 'Free Plain-File Markdown Notes for Any Mac Since macOS 10.15',
      bestFor: 'Older macOS, Intel, plain files',
      why: '**SoloMD is a free, MIT-licensed Markdown notes app that keeps notes as plain .md files in a folder you choose.** Its [README](https://github.com/zhitongblog/solomd) lists one universal build for Apple silicon and Intel from macOS 10.15, installable from the Mac App Store, a DMG or Homebrew, and says the desktop app auto-discovers local Ollama, LM Studio, Jan, vLLM and llama.cpp servers. AI calls go from your Mac to the provider you picked, and cloud providers work with your own key.',
      skip: 'Skip it if you want the model included, because SoloMD needs a local server or a cloud key, or if you want a company behind the app: the licence is in an individual’s name, not a company’s. Its bundled MCP server lets other AI clients read and edit your notes, so keep a backup, and a cloud provider you add receives what the AI reads.',
    },
    {
      slug: 'knovum',
      role: 'Free Library for Notes, PDFs and Recordings With Cited Answers',
      bestFor: 'Notes plus PDFs plus recordings',
      why: '**Knovum is a free, MIT-licensed Mac and Windows workspace that keeps notes, PDFs and recordings in one library and answers with citations to the page or timestamp.** Its [README](https://github.com/madebyzan/knovum) says it needs macOS 14 or later on Apple silicon or Intel, installs from a DMG or Homebrew, transcribes recordings on your machine once its speech models are downloaded, and works with Ollama, any OpenAI-compatible endpoint or cloud keys you bring.',
      skip: 'Skip it if you want a notarized app: the README says builds are not yet notarized, so macOS asks you to confirm the first launch, and you should only do that for a file from the maker’s own release page. The README lists macOS and Windows only, and a cloud model you choose receives the task context for each question.',
    },
    {
      slug: 'smart-second-brain',
      role: 'Obsidian Plugin With Search, a Topic Graph and an Agent',
      bestFor: 'Obsidian vaults, oMLX or Ollama',
      why: '**Smart Second Brain is a free, MIT-licensed Obsidian plugin that combines meaning-based search, a topic graph and an agent that reads and writes your notes.** Its [README](https://github.com/s2b-dev/smart-second-brain) says it installs from Obsidian’s community plugins, and [its privacy page](https://smartsecondbrain.dev/privacy/model/) names Ollama, oMLX and LM Studio as the local providers, while cloud providers are untrusted by default and cannot read notes you mark private.',
      skip: 'Skip it if you want a notes app of its own, because it needs Obsidian, and an embedding model is needed for meaning-based search. The README says the project is maintained in the maintainers’ spare time, and because the agent can write notes, keep a backup of the vault.',
    },
    {
      slug: 'markra',
      role: 'Free Markdown Editor Where AI Edits Stay Previews Until You Accept',
      bestFor: 'Approve each AI edit, Homebrew',
      why: '**Markra is a free, AGPL-3.0 Markdown editor for Mac, Windows and Linux in which AI edits are previews until you accept, reject or copy them.** Its [README](https://github.com/markrahq/markra) lists a Homebrew cask, builds for Apple silicon and Intel, local models through Ollama, and cloud providers or any OpenAI-compatible endpoint. It works on local files and folders and needs no account.',
      skip: 'Skip it if you do not want usage statistics: its [privacy document](https://github.com/markrahq/markra/blob/v2/docs/privacy.md) says desktop release builds share them by default, with an off switch under Settings, General, Privacy. The same document says events exclude document contents and AI prompts, and AI requests go only to the endpoint you set.',
    },
    {
      slug: 'hillnote',
      role: 'Markdown Workspace With a Free Plan, Ollama and Apple Intelligence',
      bestFor: 'Free plan, local AI, optional sync',
      why: '**Hillnote is a Markdown notes workspace that stores your files on your own disk and, according to [its website](https://hillnote.com), runs local AI through Ollama models and Apple Intelligence on its free plan.** The site’s Mac download leads to GitHub releases. Cloud models and sync are optional, and its [privacy policy](https://hillnote.com/privacy) says documents are uploaded only when you turn sync on for a workspace.',
      skip: 'Skip it if you want no analytics by default: the privacy policy says anonymous usage analytics are on in the desktop app until you switch them off under Settings, Advanced. The paid plans add synced storage and your own API key, so check the pricing page for what the free plan leaves out.',
    },
    {
      slug: 'trilium-notes',
      role: 'Free Notes Tree With an Optional Assistant That Asks Before Changing Notes',
      bestFor: 'Notes tree, own server later',
      why: '**Trilium Notes is a free, AGPL-3.0 note-taking app that keeps notes in a hierarchical tree, as a Mac desktop app or on a server you host.** Its [README](https://github.com/TriliumNext/Trilium) lists a macOS DMG and a Homebrew cask, and [the documentation](https://docs.triliumnotes.org/user-guide/llm) says the AI integration is off until you enable it, lists Ollama and LM Studio as local providers, and asks before changes in its default permission mode.',
      skip: 'Skip it if you want the AI to stay read-only: when note access is on, the assistant can edit, move and delete notes, and the “Don’t ask” mode runs those changes without asking. The documentation says edits save a revision you can revert and deleted notes can be restored, but attribute changes have no history.',
    },
    {
      slug: 'ultrajournal',
      role: 'Journal App With On-Device Chat, Free Core and a One-Time Pro Purchase',
      bestFor: 'Journaling, macOS 14, one-time Pro',
      why: '**UltraJournal is a journaling app that, according to [its website](https://ultrajournal.app), runs its AI on the device and is available for Mac with macOS 14 or later.** Version 3.2.0 lists an offline chat that turns a conversation into a diary draft, using a Qwen3.5-0.8B text model and a SenseVoice Small speech model that download on demand. The core app is free with no account, and Pro is a one-time purchase.',
      skip: 'Skip it if you want a general notes workspace: it is built around diary entries, and the site describes transcription and diary search mainly in its iPhone and video-diary sections, not explicitly for the Mac. Its pages are Chinese-first, so check the App Store listing for the languages the app supports.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by macOS Version, Model Setup, File Format and What the AI May Change',
    items: [
      '**Check your macOS version first.** The makers state their own limits: Local AI Notes needs macOS 26 or later, Knovum and UltraJournal need macOS 14 or later, and the SoloMD README lists macOS 10.15 or later.',
      '**Decide whether you want a model included or a model app you run.** Local AI Notes bundles a small model and offers a larger optional one, UltraJournal downloads its models on demand, and SoloMD, Knovum, Markra, Trilium Notes and Smart Second Brain work with a provider such as Ollama that you set up, while Hillnote lists Ollama models and Apple Intelligence. The Runs column shows Local or Hybrid for every app.',
      '**Choose plain files or a library.** SoloMD keeps notes as .md files in a folder you choose and Markra works on local files and folders, while Knovum keeps its structure in a local database with media as managed files and Trilium Notes keeps a notes tree.',
      '**Check what the AI is allowed to do.** The Trilium Notes assistant can edit, move and delete notes depending on its permission mode, the Smart Second Brain agent writes notes, and Markra shows edits as previews, so decide how much you let each app change before you point it at your real notes.',
      '**Map every place data can still leave.** A cloud provider you add receives what the AI reads, Knovum sends task context to a cloud model you choose, and Markra and Hillnote say usage analytics are on by default in their desktop apps, with an off switch.',
      '**Plan the install route and the update date.** Local AI Notes, UltraJournal and SoloMD list the Mac App Store, SoloMD, Markra, Knovum and Trilium Notes list Homebrew, and Knovum asks you to confirm an unnotarized first launch. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Notes Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged notes and integrations and whose record lists Mac under platforms. It leaves out apps that are not notes apps (an AI memory server, a bookmark manager, a Zotero plugin and a wiki engine) and two notes apps whose AI chat calls cloud providers. It also contains Obsidian plugins, server apps with a desktop client and apps with an online engine by default, so read the Runs column. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so the table and the facts lines match the record. A licence named here covers the app itself; models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, documentation or store listing, linked in the picks, including the macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about answer quality, speed or accuracy.',
      'An app is only listed with its own PromptQuorum review. Obsidian itself is not an app in the directory, so its plugins are listed by name, the Notes app that ships with macOS is not covered here, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming every notes app includes a model.** Only Local AI Notes and UltraJournal bring their own language models in this list, and Hillnote lists Apple Intelligence next to Ollama; SoloMD, Knovum, Markra, Trilium Notes and Smart Second Brain need a provider, which is either a local server such as Ollama or a cloud key, and the cloud route sends what the AI reads to that provider.',
      '**Ignoring the macOS version.** Local AI Notes needs macOS 26 or later and Knovum and UltraJournal need macOS 14 or later, according to their makers, so check About This Mac before you download a model.',
      '**Pointing a cloud provider at a whole vault.** Smart Second Brain marks cloud providers untrusted by default and lets you mark notes private, and a cloud provider added to SoloMD, Knovum or Markra sees the text it is sent. Decide which notes may leave before you add a key.',
      '**Letting an AI agent change notes without a backup.** The Trilium Notes assistant, the Smart Second Brain agent and the SoloMD MCP server can all edit notes, and Trilium Notes can delete them, so copy a small folder first, keep an off-device backup and check what each app lets you undo. This page is general information, not legal advice.',
      '**Opening an unnotarized download from an unknown source.** Knovum says its builds are not yet notarized, so macOS asks you to confirm the first launch; do that only for a file from the maker’s own release page or a Homebrew entry you trust.',
      '**Expecting the same features on a phone.** Local AI Notes has no sync between devices, and the other apps differ by phone and by feature, so check each maker’s page before you plan around an iPhone.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI notes app for Mac?', a: 'It depends on your macOS version and on whether you want a model included. Local AI Notes is the free pick with models on the Mac but needs macOS 26, SoloMD works from macOS 10.15 with a local server you run, Knovum fits notes plus PDFs and recordings, and Smart Second Brain suits an Obsidian vault. The picks above give the reason for each.' },
      { q: 'Which of these apps include a model, and which need Ollama?', a: 'Local AI Notes bundles a small model and offers an optional larger one that downloads on request, and UltraJournal downloads its text and speech models on demand. SoloMD, Knovum, Markra, Trilium Notes and Smart Second Brain bring no language model of their own: their makers list Ollama or other local servers, and most also accept cloud providers. Hillnote lists Ollama models and Apple Intelligence. The Runs column shows Local or Hybrid.' },
      { q: 'Which of these notes apps work on an older Mac or an Intel Mac?', a: 'SoloMD lists one universal build for Apple silicon and Intel from macOS 10.15, and Knovum and Markra list builds for both chip types, with Knovum needing macOS 14 or later. Local AI Notes needs macOS 26 or later and UltraJournal macOS 14 or later per their makers; Smart Second Brain follows Obsidian, which you check on its own site. Check each maker’s page for your exact Mac.' },
      { q: 'Which of these Mac notes apps are free?', a: 'Local AI Notes, SoloMD, Knovum, Markra, Smart Second Brain and Trilium Notes are listed as free. Hillnote has a free plan and paid plans with more synced storage, and UltraJournal is free at its core with a one-time Pro purchase. Check each review for limits and optional paid parts.' },
      { q: 'Can the AI change or delete my notes?', a: 'In some apps it can. The Trilium Notes documentation says its assistant can edit, move and delete notes depending on the permission mode, the Smart Second Brain agent reads and writes notes, the SoloMD MCP server lets other AI clients edit them, and Markra keeps AI edits as previews until you accept them. Keep a backup before you connect an app to your real notes.' },
      { q: 'Do these apps keep my notes in plain files?', a: 'Some do. SoloMD keeps notes as plain .md files in a folder you choose and Markra works on local files and folders, while Knovum keeps its structure in a local database with media as managed files, and Trilium Notes keeps a notes tree. Where the AI reads those notes is a separate setting, so check the provider you choose.' },
      { q: 'Is there a phone version of these apps?', a: 'The makers describe phone versions for some: SoloMD, Hillnote, Local AI Notes and UltraJournal list iPhone apps, Trilium Notes lists an Android app, and Smart Second Brain follows Obsidian mobile. Local AI Notes has no sync between devices. This page covers the Mac only; for phones, the general [local LLM apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) and [for Android](/power-local-llm/best-local-llm-apps-android) lists cover chat apps.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared): the guide for turning PDFs and scans into Markdown and text before they go into your notes.',
      '[Best Local AI Notes Apps and Plugins](/power-local-llm/best-local-ai-notes-apps): the parent list across Obsidian plugins, servers and every device.',
      '[Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian): the step-by-step guide to running Ollama and plugins in an Obsidian vault.',
      '[Obsidian and Logseq AI Plugins, Compared](/power-local-llm/obsidian-logseq-ai-plugins): five plugins for those two apps, side by side.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps) and [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the neighbour lists for recording meetings and finding files by meaning.',
      '[Best Local AI Writing Apps](/power-local-llm/best-local-ai-writing-apps) and [Local AI App With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): the neighbours for drafting text and chatting with your documents.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): the Mac list for chat apps and model runners.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Note-taking software', 'macOS', 'Local AI'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-ai-notes-apps-for-mac',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-notes-apps',
  roundup: { cats: ['notes-integrations'], plat: 'mac', exclude: ['basic-memory', 'grimoire', 'papersgpt', 'synthadoc', 'kuku', 'affine'] },
  guideSlug: 'local-pdf-parsers-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
