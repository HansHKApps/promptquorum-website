import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-writing-apps-for-mac/de'
import { copy as fr } from './best-local-ai-writing-apps-for-mac/fr'
import { copy as ja } from './best-local-ai-writing-apps-for-mac/ja'
import { copy as zh } from './best-local-ai-writing-apps-for-mac/zh'
import { copy as es } from './best-local-ai-writing-apps-for-mac/es'
import { copy as pt } from './best-local-ai-writing-apps-for-mac/pt'
import { copy as ar } from './best-local-ai-writing-apps-for-mac/ar'
import { copy as ko } from './best-local-ai-writing-apps-for-mac/ko'

// Sub-list of best-local-ai-writing-apps (wave 2): "which local AI writing app should I pick on a Mac?"
// Picks chosen for the Mac: works-in-any-app (Cotabby, Pretype, Kerlig) first, then own-window, mail and Word; each verified on the maker's own page on 2026-12-26.
// Not a filtered copy: parent picks Reply Better AI and Markra are left to the table, Pretype and Pagekin are new here, the order starts from system-wide Mac apps.
// Overlap (checked 2026-12-26): parent best-local-ai-writing-apps (all computers), local-ai-writing-document-apps-compared (feature table), replace-grammarly-notion-ai-with-local (models for grammar work),
// best-local-llm-apps-mac (general chat on a Mac), best-local-ai-notes-apps-for-mac (notes). Linked, not repeated.
export const en: ListCopy = {
  title: 'Best Local AI Writing Apps for Mac: 9 Picks for Autocomplete and Email',
  seoTitle: 'Best Local AI Writing Apps for Mac: 9 Picks to Try',
  metaDescription: 'Nine Mac writing apps that use a local model: Kerlig, Cotabby, Pretype, Lexicon, Inboxly, ThunderAI and more. macOS version, price and licence per app.',
  twitterDescription: 'Which local AI writing app should you pick on a Mac? Nine apps for autocomplete, rewriting and email, by macOS version, price and licence, with facts from the app records.',
  intro: 'Nine apps cover the main ways to write with a model on your own Mac: {app:kerlig}, {app:cotabby}, {app:pretype}, {app:writeamp}, {app:lexicon}, {app:inboxly}, {app:thunderai}, {app:gptlocalhost} and {app:pagekin}. This list is about writing on macOS, where a few apps work inside other Mac apps; for all computers see the [list for every computer](/power-local-llm/best-local-ai-writing-apps), and for Windows the [Windows list](/power-local-llm/best-local-ai-writing-apps-for-windows). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged writing and email.',
  audience: 'Mac users who want to write, rewrite, proofread or draft email with a model on their own Mac instead of pasting text into a web chatbot',
  readTime: '8 min read',
  primaryTerm: 'local AI writing apps for Mac',
  targetKeywords: ['local ai writing app mac', 'offline ai writing assistant mac', 'grammarly alternative mac local', 'ai autocomplete mac local', 'rewrite text mac local ai', 'ai email reply mac local', 'ollama writing app mac', 'writing tools mac alternative'],
  leadAnswerBlock: '**On a Mac, start with Cotabby for free autocomplete in other apps or Kerlig for a paid hotkey writing app. Pick Lexicon to proofread, Inboxly or ThunderAI for email, GPTLocalhost for Word and Pagekin for novels.**',
  quickAnswer: {
    question: 'What is the best local AI writing app for Mac?',
    answer: 'It depends on where you write and which macOS you run. Cotabby (macOS 14 or later) and Pretype (macOS 26, Apple silicon) finish your sentences in other apps, Kerlig writes from a hotkey in other apps, Lexicon proofreads and rewrites in its own window, and Inboxly, ThunderAI and GPTLocalhost cover a mail app, Thunderbird and Word.',
    bullets: [
      'Free autocomplete in other apps: Cotabby (macOS 14 or later) or Pretype (macOS 26 and Apple silicon).',
      'A hotkey writing app you pay for once: Kerlig. A free proofreader and rewriter: Lexicon.',
      'Email: Inboxly for a Mac mail app (macOS 15 or later, Apple silicon, beta) or ThunderAI for Thunderbird.',
      'Word for Mac: GPTLocalhost. A long novel in Chinese or English: Pagekin.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine local AI writing apps for the Mac are picked by where you write, macOS version and price, with platforms, price and licence read from each app’s directory record.',
    plain: 'A writing app helps you write, rewrite, proofread or draft email. “Local” means the model runs on your own Mac, or the app connects to a model server you run, instead of sending your text to a web service. Several of these apps can also use cloud models, so check the Runs column.',
    items: [
      'Free autocomplete in other Mac apps: {app:cotabby} (macOS 14 or later) or {app:pretype} (macOS 26, Apple silicon).',
      'Paid autocomplete you buy once: {app:writeamp} (macOS 14 or later, Apple silicon).',
      'A paid hotkey writing app for other apps: {app:kerlig}. A free proofreader and rewriter: {app:lexicon}.',
      'Email: {app:inboxly} (a Mac mail app, beta) or {app:thunderai} (a Thunderbird add-on).',
      'Word: {app:gptlocalhost}. Long novels in Chinese or English: {app:pagekin}.',
      'General chat is a different job and has its own list: [Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac).',
    ],
  },
  which: {
    title: 'Which App for Which Situation on a Mac',
    text: '**Decide first whether the app must work inside other Mac apps or only in one place, then check the macOS version.** This page covers the Mac only; the [list for every computer](/power-local-llm/best-local-ai-writing-apps) and the [Windows list](/power-local-llm/best-local-ai-writing-apps-for-windows) cover the rest, and each line below names the app to try first.',
    items: [
      '**Finish your sentences as you type, in other apps, for free:** {app:cotabby} on macOS 14 or later, or {app:pretype} if you run macOS 26 on Apple silicon and want suggestions that learn from your own writing.',
      '**Pay once for autocomplete with a choice of local model sizes:** {app:writeamp}.',
      '**Rewrite, proofread or reply to selected text in other apps from a hotkey:** {app:kerlig}, which you pay for once.',
      '**Proofread and rewrite in a free editor of its own:** {app:lexicon}, with Mac builds for Apple silicon and Intel.',
      '**Draft replies in a mail app of its own, on a recent Mac:** {app:inboxly}. **Write and rewrite email inside Thunderbird:** {app:thunderai}.',
      '**Write inside Microsoft Word for Mac with your own model server:** {app:gptlocalhost}.',
      '**Plan and draft a long novel in Chinese or English:** {app:pagekin}.',
      '**Markdown files or browser text fields:** {app:markra} edits Markdown and {app:reply-better-ai} works in browser text fields, and both are in the table. For other Mac jobs see the [notes list for Mac](/power-local-llm/best-local-ai-notes-apps-for-mac), the [translation list for Mac](/power-local-llm/best-offline-translation-apps-for-mac) and the [dictation list for Mac](/power-local-llm/best-offline-dictation-apps-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'kerlig',
      role: 'Paid Mac App That Writes in Other Apps From a Hotkey',
      bestFor: 'Other Mac apps, hotkey, pay once',
      why: '**Kerlig is a paid Mac app that writes emails and replies, proofreads and rewrites selected text in other apps from a hotkey you define.** [The maker’s site](https://kerlig.com) names macOS 12 or later on Apple silicon and Intel, a direct download, Apple Foundation Models, Ollama and LM Studio as local options next to your own API keys for cloud providers, and a one-time purchase with no subscription.',
      skip: 'Skip it if you want a free app. [The maker’s site](https://kerlig.com) says that with a cloud provider your messages are sent directly to that provider, and that reading window content in its Agentic Mode uses the macOS Accessibility permission.',
    },
    {
      slug: 'cotabby',
      role: 'Free Autocomplete That Works in Other Mac Apps',
      bestFor: 'Free autocomplete, macOS 14 or later',
      why: '**Cotabby is a free, open-source Mac app that suggests the next words as ghost text in the app you are typing in.** [The maker’s site](https://cotabby.app) names macOS 14 or later with Apple silicon recommended, a DMG or Homebrew install, Apple Intelligence on macOS 26 or a downloaded local model, and an AGPL-3.0 licence; the [README](https://github.com/FuJacob/cotabby) adds an optional OpenAI-compatible engine that you point at an endpoint such as a local Ollama.',
      skip: 'Skip it if you want to proofread or rewrite finished text, because it completes what you are typing. [The maker’s site](https://cotabby.app) lists Accessibility, Input Monitoring and Screen Recording access and says Screen Recording reads a screenshot around the field for context. It also says Cotabby stays out of password fields and terminals. Skip it too if you want a stable release: every release on its [releases page](https://github.com/FuJacob/cotabby/releases) is tagged beta, and the newest is v0.7.0-beta.',
    },
    {
      slug: 'pretype',
      role: 'Free Autocomplete for Apple Silicon Macs on macOS 26',
      bestFor: 'macOS 26, suggestions in your style',
      why: '**Pretype is a free, MIT-licensed Mac app that shows ghost text at the cursor, and Tab takes the next word.** Its [README](https://github.com/nikiomori/pretype) requires macOS 26 or later on Apple silicon, installs with Homebrew or a zip download, and says the default model runs on the Mac, while hosted providers or a local server such as Ollama are optional and off by default.',
      skip: 'Skip it if your Mac cannot run macOS 26 or has an Intel chip. The README says Pretype learns from a local journal that you can clear or disable, so look at that setting before you use it for private text.',
    },
    {
      slug: 'writeamp',
      role: 'Paid Mac Autocomplete With Local Models or Apple Intelligence',
      bestFor: 'Mac, paid autocomplete, pay once',
      why: '**WriteAmp is a paid Mac menu bar app that suggests your next words in other apps, and Tab accepts them.** [The maker’s site](https://writeamp.site) says suggestions are generated on the Mac by a local model or Apple Intelligence, names macOS 14 or later on Apple silicon, and sells a one-time licence for up to three Macs after a 30-day trial.',
      skip: 'Skip it if you want a free or open-source app. The maker’s terms call the source MIT-licensed, but we found no public repository. The site also says screen context is on by default, so check that setting and the permissions.',
    },
    {
      slug: 'lexicon',
      role: 'Free Proofreader and Rewriter in Its Own Mac Window',
      bestFor: 'Proofreading, Apple silicon or Intel',
      why: '**Lexicon is a free, MIT-licensed writing app that proofreads and rewrites in its own editor window.** Its [README](https://github.com/AashishH15/Lexicon) lists Mac builds for Apple silicon and Intel, local LanguageTool checks, rewrite tools with tone options, downloadable local models and optional Ollama or LM Studio servers.',
      skip: 'Skip it if you want suggestions inside other Mac apps, because Lexicon is mainly its own window. The README also says the Mac build is pre-release and unsigned, so macOS Gatekeeper may block it.',
    },
    {
      slug: 'inboxly',
      role: 'Mac Mail App With AI Reply Drafts',
      bestFor: 'A Mac mail app, macOS 15 or later',
      why: '**Inboxly is a Mac mail app that puts several accounts in one inbox and, according to its maker, runs its models on the Mac.** [The maker’s page](https://actnow.dev/inboxly) names macOS 15 or later on Apple silicon, Gmail, iCloud and any IMAP account, reply drafts, rewriting, summaries, sorting and search by meaning, and a free trial followed by a one-time licence. It calls the current version a beta.',
      skip: 'Skip it if you need an Outlook sign-in (the maker’s page says that comes later), have an Intel Mac or want a finished release. The page says it connects to your mail servers with an app password or authorization code, and to the maker’s site for model downloads, updates and licence checks.',
    },
    {
      slug: 'thunderai',
      role: 'Free Thunderbird Add-On for Email Replies and Rewrites',
      bestFor: 'Email in Thunderbird on a Mac',
      why: '**ThunderAI is a free, GPL-3.0 add-on that replies to, proofreads, rewrites, summarizes and translates email inside Thunderbird.** Its [README](https://github.com/micz/ThunderAI) needs Thunderbird 140.0 or later, installs from the Thunderbird add-ons site and lists Ollama, which runs locally, and OpenAI-compatible servers next to ChatGPT, the OpenAI API, Gemini and Claude; [Thunderbird](https://www.thunderbird.net/en-US/thunderbird/all/) itself offers a macOS download.',
      skip: 'Skip it if you do not use Thunderbird. The README says selected emails or text are sent to the AI provider you configure, so a cloud choice sends that text to its provider.',
    },
    {
      slug: 'gptlocalhost',
      role: 'Word for Mac Add-In for Your Own Model Server',
      bestFor: 'Microsoft Word on the Mac',
      why: '**GPTLocalhost is a Microsoft Word add-in that sends your text to a model server you run, such as Ollama or LM Studio.** [The maker’s site](https://gptlocalhost.com) names Word 2019 or Microsoft 365 on the Mac including Apple silicon, shows a Mac App Store badge, lists cloud models with your own key as an option, and describes a free tier with no sign-up and a one-time paid licence.',
      skip: 'Skip it if you do not write in Word, because it is an add-in, not an editor. [The maker’s site](https://gptlocalhost.com) says text goes to the provider you choose when you pick a cloud model, so keep a local server selected if that matters to you.',
    },
    {
      slug: 'pagekin',
      role: 'Free Novel-Writing App With Mac Installers for Both Chips',
      bestFor: 'Long novels in Chinese or English',
      why: '**Pagekin is a free desktop app for planning and drafting long novels chapter by chapter with a model you choose.** [The maker’s site](https://www.orz.md/ai-novel-writer) describes characters, outlines, chapter blueprints and drafts kept in a local project folder, and the [README](https://github.com/EthanYoQ/Pagekin) offers separate Mac DMGs for Apple silicon and Intel, names Ollama and cloud providers and a GPL-3.0 licence.',
      skip: 'Skip it if you write in another language: [the data FAQ](https://github.com/EthanYoQ/Pagekin/blob/master/docs/guide/faq.en.md) says a book can be written in Chinese or English. The README also says the Mac build is not notarized, so macOS Gatekeeper may block it.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Where You Write, macOS Version, Permissions and Where the Work Runs',
    items: [
      '**Decide where you write.** Cotabby and Pretype work inside other apps, Kerlig works from a hotkey on selected text, Lexicon and Pagekin are windows of their own, and Inboxly, ThunderAI and GPTLocalhost sit in a mail app, in Thunderbird or in Word. WriteAmp also works inside other apps, according to its maker.',
      '**Check your macOS version and chip.** The makers state their own limits: Cotabby needs macOS 14 or later, Inboxly macOS 15 or later on Apple silicon, Pretype macOS 26 on Apple silicon, and Kerlig lists macOS 12 or later on Apple silicon and Intel.',
      '**Look at how it installs.** The picks come as a DMG, a Homebrew cask or a store badge, and the Lexicon and Pagekin READMEs say their Mac builds are unsigned or not notarized, so download only from the links on the maker’s own pages.',
      '**Read the permission list.** Autocomplete and hotkey apps ask for Accessibility access, and Cotabby’s site also lists Input Monitoring and Screen Recording, so read each prompt before you allow it.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid. Hybrid apps can also send text to a cloud provider you configure, and some need a model server such as Ollama.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Writing and Email Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged writing and email and whose record lists Mac under platforms. It also contains hosted assistants, office editors and research tools where writing is one feature among several, so read the Runs column. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads or connects to carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the macOS versions and chips they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about writing quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review, and Apple’s built-in Writing Tools are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”. The picks cover different places to write, so the order is not a ranking.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting autocomplete to proofread.** Cotabby completes what you are typing, while Lexicon and Kerlig work on text you have already written, so match the app to the job.',
      '**Installing an app your Mac cannot run.** Pretype’s [README](https://github.com/nikiomori/pretype) requires macOS 26 on Apple silicon and [Inboxly’s page](https://actnow.dev/inboxly) names macOS 15 or later on Apple silicon, so check About This Mac first.',
      '**Assuming “local” covers the whole app.** Check the Runs column and the engine setting: [Kerlig’s site](https://kerlig.com) says messages go directly to the provider when you use a cloud key, and the [ThunderAI README](https://github.com/micz/ThunderAI) says selected email text goes to the provider you configure.',
      '**Granting access without reading it.** Writing tools read what you type and, in a mail app, your mail, so check which permissions they ask for ([Cotabby’s site](https://cotabby.app) lists Accessibility, Input Monitoring and Screen Recording), which mailbox access an app wants ([Inboxly’s page](https://actnow.dev/inboxly) describes an app password or authorization code) and where your text is sent when you configure a cloud model. This is general information, not legal or security advice.',
      '**Opening an unsigned build without checking the source.** The [Lexicon](https://github.com/AashishH15/Lexicon) and [Pagekin](https://github.com/EthanYoQ/Pagekin) READMEs say their Mac builds are unsigned or not notarized, so install only from the links on the maker’s own pages.',
      '**Sending an AI draft unread.** A rewrite can change facts, names, tone or your own voice, so read the result before you send or publish it.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI writing app for Mac?', a: 'It depends on where you write and which macOS you run. Cotabby is the free autocomplete pick for macOS 14 or later, Kerlig the paid hotkey app that works in other apps, Lexicon the free proofreader, and Inboxly, ThunderAI and GPTLocalhost cover a mail app, Thunderbird and Word. The picks above give the reason for each.' },
      { q: 'Does the Mac not already have built-in writing tools?', a: 'It does: Apple’s [Mac guide](https://support.apple.com/guide/mac-help/use-writing-tools-mchldcd6c260/mac) says Writing Tools help you write and rewrite selected text and proofread and summarize documents, that they work with Apple Intelligence, and that Apple Intelligence is not available in all languages or regions. This list covers separate apps, which their makers describe with extras such as a choice of local models, hotkeys or a mail app; PromptQuorum did not compare them with the built-in feature.' },
      { q: 'Is there a local alternative to Grammarly on a Mac?', a: 'Lexicon has a built-in proofreader: its [README](https://github.com/AashishH15/Lexicon) describes inline checks with a local LanguageTool, rewrite tools and downloadable local models, with Mac builds for Apple silicon and Intel. [Kerlig’s site](https://kerlig.com) lists “Fix spelling and grammar” as an action in any app. For which models do the grammar work, see [Replace Grammarly and Notion AI with a Local LLM](/power-local-llm/replace-grammarly-notion-ai-with-local).' },
      { q: 'Which of these apps need an Apple silicon Mac or a recent macOS?', a: 'It depends on the app. According to the makers, Pretype needs macOS 26 on Apple silicon, Inboxly macOS 15 or later on Apple silicon, and Cotabby macOS 14 or later with Apple silicon recommended and Apple Intelligence on macOS 26. Kerlig lists macOS 12 or later on Apple silicon and Intel, Lexicon and Pagekin offer builds for both chips, and GPTLocalhost names Word 2019 or Microsoft 365 including Apple silicon. WriteAmp needs macOS 14 or later on Apple silicon.' },
      { q: 'Which of these apps work inside other Mac apps?', a: 'According to their makers, Cotabby and Pretype show suggestions at the cursor in other apps, and Kerlig works on selected text from a hotkey in other apps. Cotabby’s site says it works in almost any editable text field and stays out of password fields and terminals. Lexicon and Pagekin are windows of their own, and Inboxly, ThunderAI and GPTLocalhost work in a mail app, in Thunderbird or in Word. The apps that work across other apps ask for macOS permissions, so read each prompt. WriteAmp also works inside other apps, according to its maker.' },
      { q: 'Which of these Mac writing apps are free?', a: 'Cotabby, Pretype, Lexicon, ThunderAI and Pagekin are listed as free. GPTLocalhost is freemium, and Kerlig and Inboxly are paid; the makers describe Kerlig as a one-time purchase and Inboxly as a one-time licence after a free trial. Cloud models you connect are billed by their providers. WriteAmp is paid, with a one-time licence after a 30-day trial.' },
      { q: 'Do these apps send my text anywhere, and do they need my mail account?', a: 'It depends on the app and the engine you choose. The Runs column shows Local or Hybrid, cloud engines send the text you select to the provider you choose, and model downloads and update checks use the network. Inboxly connects to your mail accounts with an app password or authorization code, ThunderAI works inside Thunderbird, which already holds your accounts, and the makers of the other picks describe working on text you type or select, so check each page before you use personal mail or documents. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Apple’s Mac guide to Writing Tools](https://support.apple.com/guide/mac-help/use-writing-tools-mchldcd6c260/mac): the built-in feature mentioned in the FAQ.',
      '[Thunderbird downloads](https://www.thunderbird.net/en-US/thunderbird/all/): the platforms Thunderbird is offered for.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Writing, Email and Document Tools Compared](/power-local-llm/local-ai-writing-document-apps-compared): the table guide that compares office editors, résumé builders and email tools by documented features.',
      '[Best Local AI Writing Apps](/power-local-llm/best-local-ai-writing-apps): the parent list with picks for every computer, and the [Windows list](/power-local-llm/best-local-ai-writing-apps-for-windows) as its sibling.',
      '[Replace Grammarly and Notion AI with a Local LLM](/power-local-llm/replace-grammarly-notion-ai-with-local): which small models can do the grammar and style work.',
      '[Best Local LLMs for Writing Emails and Business Documents](/local-llms/best-local-llms-business-writing): which models to run for business writing.',
      '[Best Local AI Notes Apps for Mac](/power-local-llm/best-local-ai-notes-apps-for-mac) and [Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): the lists for notes and Markdown vaults.',
      '[Best Offline Translation Apps for Mac](/power-local-llm/best-offline-translation-apps-for-mac) and [Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): the neighbour lists for translating text and typing by voice.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac) and [Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): assistants and general chat on a Mac.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Writing assistant', 'macOS', 'Email drafting'],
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
  slug: 'best-local-ai-writing-apps-for-mac',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-writing-apps',
  // Table excludes proposed (reported to the orchestrator): dossier (job-search app, its desktop app has no Mac build), open-science-desktop (research workbench), loyal-ai (invite-only), rowboat and gaia (personal assistants for mail and meetings), flymd (Markdown editor in the notes category) and text-generator (an Obsidian plugin, not a Mac app).
  roundup: { cats: ['writing-email'], plat: 'mac', exclude: ['dossier', 'open-science-desktop', 'loyal-ai', 'text-generator', 'rowboat', 'gaia', 'flymd'] },
  guideSlug: 'local-ai-writing-document-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
