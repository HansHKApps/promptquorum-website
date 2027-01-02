import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-writing-apps/de'
import { copy as fr } from './best-local-ai-writing-apps/fr'
import { copy as ja } from './best-local-ai-writing-apps/ja'
import { copy as zh } from './best-local-ai-writing-apps/zh'
import { copy as es } from './best-local-ai-writing-apps/es'
import { copy as pt } from './best-local-ai-writing-apps/pt'
import { copy as ar } from './best-local-ai-writing-apps/ar'
import { copy as ko } from './best-local-ai-writing-apps/ko'

// List #23 (wave 1): writing and email. Question answered: "which local app do I pick to write, rewrite, proofread or draft email with a model on my own computer?"
// Overlap (checked 2026-12-26): local-ai-writing-document-apps-compared (feature table of office editors, résumé builders, email tools; this list picks one app per need),
// replace-grammarly-notion-ai-with-local (which small models do grammar work), local-llm-email-and-calendar-automation (Thunderbird triage how-to), best-local-llms-business-writing (models, not apps),
// best-local-ai-chat-apps (general chat) and best-local-ai-notes-apps (notes). Links them instead of repeating them.
export const en: ListCopy = {
  title: 'Best Local AI Writing Apps: 9 Picks for Rewriting and Email',
  seoTitle: 'Best Local AI Writing Apps for Rewriting and Email',
  metaDescription: 'Nine local AI writing apps to pick from, including Lexicon, Cotabby, WriteAmp, Kerlig and ThunderAI. Compare their platforms, price and licence.',
  twitterDescription: 'Which app should you pick to write, rewrite, proofread or draft email with a local AI model? Nine apps by platform and need, with price and licence from the app records.',
  intro: 'Nine apps cover most ways to write, rewrite, proofread and draft email with a model on your own computer: {app:lexicon}, {app:cotabby}, {app:writeamp}, {app:kerlig}, {app:gptlocalhost}, {app:thunderai}, {app:reply-better-ai}, {app:markra} and {app:inboxly}. This list tells you which one to pick by where you write: an editor with its own window, any text field, Word, Thunderbird, a browser or a Mac mail app. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged writing and email.',
  audience: 'People who want to write, rewrite, proofread or draft email with a model on their own computer instead of pasting text into a web chatbot',
  readTime: '8 min read',
  primaryTerm: 'local AI writing apps',
  targetKeywords: ['local ai writing app', 'offline ai writing app', 'local grammarly alternative', 'offline grammar checker ai', 'ai email draft local', 'ollama writing app', 'ai autocomplete mac local', 'rewrite text with local ai'],
  leadAnswerBlock: '**For most people, start with Lexicon: it is free, MIT-licensed and proofreads and rewrites text on Windows, Mac and Linux. Pick ThunderAI for email in Thunderbird, Reply Better AI for browser replies, Cotabby for Mac autocomplete, and Kerlig for a paid Mac app that works in any app.**',
  quickAnswer: {
    question: 'What is the best local AI writing app?',
    answer: 'It depends on where you write. Lexicon is the free all-round pick for proofreading and rewriting. ThunderAI and Reply Better AI draft email replies in Thunderbird and in the browser, Cotabby and Kerlig work in other apps on a Mac, GPTLocalhost works in Word, Markra edits Markdown and Inboxly is a Mac mail app.',
    bullets: [
      'Proofreading and rewriting on Windows, Mac or Linux: Lexicon (free, MIT licence).',
      'Email: ThunderAI for Thunderbird (free, GPL-3.0), Reply Better AI for browser text fields (free, MIT) and Inboxly for a Mac mail app (paid).',
      'Mac, in any app: Cotabby for autocomplete (free, AGPL-3.0) or Kerlig for a hotkey writing app (paid, one-time purchase).',
      'Word or Markdown: GPTLocalhost for Microsoft Word (freemium) and Markra for Markdown files (free, AGPL-3.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine local AI writing apps are picked by where you write, with price, platforms and licence read from each app’s directory record.',
    plain: 'A writing app helps you write, rewrite, proofread or draft email. “Local” means the model runs on your own computer, or the app connects to a model server you run, instead of sending your text to a web service. Many of these apps can also use cloud models, so check the Runs column.',
    items: [
      'Free all-round app for Windows, Mac and Linux: {app:lexicon}.',
      'Email: {app:thunderai} (Thunderbird), {app:reply-better-ai} (browser) or {app:inboxly} (Mac mail app).',
      'Mac, in any app: {app:cotabby} for autocomplete, {app:kerlig} for a paid hotkey writing app.',
      'Paid autocomplete you buy once: {app:writeamp} (macOS 14 or later, Apple silicon).',
      'Word: {app:gptlocalhost}. Markdown files: {app:markra}.',
      'General chat is a different job and has its own list: [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps).',
    ],
  },
  which: {
    title: 'Which App for Which Need',
    text: '**Pick by where you write first, then by the job.** Each line names the app to try first.',
    items: [
      '**Proofread and rewrite in a free desktop editor:** {app:lexicon}.',
      '**Finish your sentences as you type in other Mac apps:** {app:cotabby}; {app:pretype} is the other Mac autocomplete app in the table.',
      '**Pay once for autocomplete with a choice of local model sizes:** {app:writeamp}.',
      '**Write, proofread or reply in any Mac app from a hotkey:** {app:kerlig}.',
      '**Write inside Microsoft Word with your own model server:** {app:gptlocalhost}.',
      '**Reply to and rewrite email in Thunderbird:** {app:thunderai}.',
      '**Rewrite drafts and write replies in webmail or other browser text fields:** {app:reply-better-ai}.',
      '**Read and draft in a Mac mail app:** {app:inboxly}.',
      '**Edit Markdown files with AI changes you approve:** {app:markra}.',
      '**A phone or a web mail assistant:** the nine picks run on a computer, so check the Platforms column in the table for {app:local-ai-mail} and {app:inbox-zero}.',
      '**One device only:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-writing-apps-for-mac) and [Windows](/power-local-llm/best-local-ai-writing-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'lexicon',
      role: 'Free Proofreading and Rewriting App for Windows, Mac and Linux',
      bestFor: 'Proofreading and rewriting',
      why: '**Lexicon is a free desktop writing app for Windows, Mac and Linux that proofreads and rewrites on your own computer.** [The maker’s site](https://lexicon-writer.pages.dev) describes built-in LanguageTool checks for spelling, grammar and style, a rewrite tool with tone options, and either downloadable local models or your own Ollama or LM Studio server. The [README](https://github.com/AashishH15/Lexicon) shows an MIT licence for the app code; bundled dependencies and model wnines carry their own licences.',
      skip: 'Skip it if you want suggestions inside your mail client or other apps: Lexicon is mainly its own editor window, and the maker lists a browser extension as a beta that needs the desktop app.',
    },
    {
      slug: 'cotabby',
      role: 'Free Mac Autocomplete in Other Apps',
      bestFor: 'Mac, finishing sentences as you type',
      why: '**Cotabby is a free Mac menu bar app that suggests the next words as ghost text in other apps.** [The maker’s site](https://cotabby.app) says you accept a suggestion with Tab and can use Apple Intelligence or a local open-source model. The [README](https://github.com/FuJacob/cotabby) names an AGPL-3.0 licence and an optional engine that connects to an endpoint you configure, such as a local Ollama.',
      skip: 'Skip it if you are not on a Mac, or if you want to proofread or rewrite finished text: it completes what you are typing. The README lists the Accessibility permission, so read what it needs before you install.',
    },
    {
      slug: 'writeamp',
      role: 'Paid Mac Autocomplete With Local Models or Apple Intelligence',
      bestFor: 'Mac, paid autocomplete, pay once',
      why: '**WriteAmp is a paid Mac menu bar app that suggests your next words in other apps, and Tab accepts them.** [The maker’s site](https://writeamp.site) says suggestions are generated on the Mac by a local model or Apple Intelligence, names macOS 14 or later on Apple silicon, and sells a one-time licence for up to three Macs after a 30-day trial.',
      skip: 'Skip it if you want a free or open-source app. The maker’s terms call the source MIT-licensed, but we found no public repository. The site also says screen context is on by default, so check that setting and the permissions.',
    },
    {
      slug: 'kerlig',
      role: 'Paid Mac Writing App With Local or Cloud Models',
      bestFor: 'Mac, any app, hotkey',
      why: '**Kerlig is a paid Mac app that writes, proofreads and rewrites text in any app from a hotkey.** [The maker’s site](https://kerlig.com) describes selecting text, pressing the hotkey and choosing an action such as an email reply, a proofread or a rewrite. It lists Apple Foundation Models, Ollama and LM Studio as local options next to your own API keys for cloud providers, and describes a one-time purchase with no subscription.',
      skip: 'Skip it if you want a free app or are not on a Mac. The maker’s site says that with a cloud provider your messages are sent directly to that provider, and that reading window content needs the macOS Accessibility permission.',
    },
    {
      slug: 'gptlocalhost',
      role: 'Word Add-In for Your Own Model Server',
      bestFor: 'Microsoft Word on Windows or Mac',
      why: '**GPTLocalhost is a Microsoft Word add-in that sends your text to a model server you run, such as Ollama or LM Studio.** [The maker’s site](https://gptlocalhost.com) lists Ollama, LM Studio and Msty Studio, says any OpenAI-compatible server works, and offers cloud models as an option with your own key. It describes a free tier that needs no sign-up and names Windows and Mac as supported.',
      skip: 'Skip it if you do not write in Microsoft Word: it is an add-in, not a stand-alone editor, and the maker’s site describes connecting it to a model server you run. With a cloud model, [the maker’s site](https://gptlocalhost.com) says your text goes to the provider you choose.',
    },
    {
      slug: 'thunderai',
      role: 'Thunderbird Add-On for Email Replies and Rewrites',
      bestFor: 'Email in Thunderbird',
      why: '**ThunderAI is a free Thunderbird add-on that drafts replies, proofreads, rewrites, summarizes and translates email.** Its [README](https://github.com/micz/ThunderAI) lists Ollama, which runs locally, and OpenAI-compatible servers next to ChatGPT, the OpenAI API, Gemini and Claude, and names a GPL-3.0 licence. Which one handles your mail is a setting you choose.',
      skip: 'Skip it if you do not use Thunderbird. The README says its free-form “Prompt this” action sends the email or selected text to the AI you configured, so with a cloud integration that text goes to its provider.',
    },
    {
      slug: 'reply-better-ai',
      role: 'Free Browser Extension for Replies and Rewrites',
      bestFor: 'Webmail and browser text fields',
      why: '**Reply Better AI is a free browser extension that rewrites a draft or writes a reply inside most text fields, such as webmail and chat apps.** [The maker’s site](https://replybetterai.com) lists Chrome’s on-device Gemini Nano, Ollama or LM Studio on your own computer, Groq and OpenRouter as engines, and says no account or subscription is needed. It also names an MIT licence with the code on GitHub.',
      skip: 'Skip it if you write in Google Docs or in desktop apps outside the browser: the maker’s site says Google Docs is not supported yet. With Groq or OpenRouter, the site says the selected text goes directly to that provider.',
    },
    {
      slug: 'markra',
      role: 'Markdown Editor With AI Edits You Approve',
      bestFor: 'Markdown files and drafts',
      why: '**Markra is a free, open-source Markdown editor where every AI edit is previewed before it is applied.** Its [README](https://github.com/markrahq/markra) says you can accept, reject or copy an edit, lists Ollama, several cloud providers and any OpenAI-compatible endpoint, and names an AGPL-3.0 licence. It offers desktop downloads for macOS, Windows and Linux and a web editor.',
      skip: 'Skip it if you write in Word or Google Docs or need a mail tool, because Markra edits Markdown files. The README points to a privacy document, so read what it says about usage statistics and about what AI requests send.',
    },
    {
      slug: 'inboxly',
      role: 'Mac Mail App With AI Reply Drafts',
      bestFor: 'A Mac mail app with AI replies',
      why: '**Inboxly is a Mac mail app that puts several accounts in one inbox and, according to its maker, drafts replies with models that run on the Mac.** [The maker’s page](https://actnow.dev/inboxly) lists Gmail, iCloud and any IMAP account, sorting into categories, search by meaning, summaries and reply drafts, and describes a free trial followed by a one-time licence. It calls the app a beta.',
      skip: 'Skip it if you are not on a Mac, need an Outlook sign-in (the maker’s page says that comes later) or want a finished release. The page also describes connections to your mail servers and to the maker’s site for model downloads, updates and licence checks.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with where you write.** Lexicon and Markra are editors with their own window; Cotabby, Kerlig and Reply Better AI work inside other apps or web pages; ThunderAI, GPTLocalhost and Inboxly sit in a mail client or in Word. WriteAmp also works inside other apps, according to its maker.',
      '**Name the job.** Autocomplete finishes your sentence, a proofreader marks errors, a rewriter changes a selection and a mail tool drafts a reply, and the picks are built mainly for different ones.',
      '**Check where the model runs.** The Runs column in the table shows Local or Hybrid. Hybrid apps can also send text to a cloud provider you configure, and some need a model server such as Ollama.',
      '**Read the permissions.** Apps that work across other apps or read mail ask for system or account access, so check the list before you install.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Writing and Email Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged writing and email. It also contains office editors, résumé builders and specialised writing tools whose main job differs from the nine picks. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads or connects to carry their own licences.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about writing quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. The picks cover different places to write, so the order is not a ranking.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting one app to do every writing job.** Autocomplete, proofreading, rewriting and email drafting are different features, and each pick is built mainly for one or two of them.',
      '**Assuming “local” covers the whole app.** Check the Runs column and the engine setting: Kerlig’s [site](https://kerlig.com), for example, says your messages are sent directly to the AI provider when you use a cloud key.',
      '**Granting access without reading it.** Writing and mail tools read personal mail and documents, so check which mailbox or account access an app requests, which system permissions it asks for (Cotabby’s [README](https://github.com/FuJacob/cotabby) lists Accessibility and an optional Screen Recording permission) and where your text is sent when you configure a cloud model. This is general information, not legal advice.',
      '**Sending an AI draft unread.** A rewrite can change facts, names, tone or your own voice, so read the result before you send or publish it.',
      '**Paying before checking the price type.** Some picks are free, others freemium or paid; read the app’s review for limits and optional paid parts.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI writing app?', a: 'For most people, Lexicon: it is free, MIT-licensed and proofreads and rewrites on Windows, Mac and Linux. For email, ThunderAI (Thunderbird) or Reply Better AI (browser); on a Mac, Cotabby or Kerlig. The right pick depends on where you write and which job you need.' },
      { q: 'Is there a local alternative to Grammarly?', a: 'Lexicon is the pick with a built-in proofreader: its maker’s site describes LanguageTool checks for spelling, grammar and style plus a rewrite tool that uses local models. Reply Better AI rewrites drafts in browser text fields. For the model side of replacing Grammarly, see [Replace Grammarly and Notion AI with a Local LLM](/power-local-llm/replace-grammarly-notion-ai-with-local).' },
      { q: 'Which apps draft email replies with a local model?', a: 'ThunderAI (Thunderbird, with Ollama or an OpenAI-compatible server), Reply Better AI (browser text fields, with Chrome’s on-device Gemini Nano, Ollama or LM Studio), Kerlig (Mac, any app, with Apple Foundation Models, Ollama or LM Studio) and Inboxly (a Mac mail app whose maker says its models run on the Mac). Each can also be set to a cloud provider, so check the engine setting.' },
      { q: 'Which of these apps are free, and which need no account?', a: 'Lexicon, Cotabby, ThunderAI, Reply Better AI and Markra are listed as free. GPTLocalhost is freemium, and Kerlig and Inboxly are paid. The makers’ pages say Lexicon, Cotabby and Reply Better AI need no account; check the other pages before you sign up for anything. WriteAmp is paid, with a one-time licence after a 30-day trial.' },
      { q: 'Which apps run on Windows or Linux?', a: 'In the Platforms column, Lexicon, ThunderAI, Reply Better AI and Markra show Windows, Mac and Linux, and GPTLocalhost shows Windows and Mac. Cotabby, Kerlig and Inboxly are Mac only. The table lists the platforms of every tagged app, including web and phone apps. WriteAmp is Mac only too.' },
      { q: 'Do I need Ollama or another model server?', a: 'Not for every pick. Lexicon downloads its own models, Cotabby can use Apple Intelligence or models it downloads, and Reply Better AI can use Chrome’s on-device Gemini Nano. GPTLocalhost connects to a model server you run or to a cloud endpoint, and ThunderAI, Kerlig and Markra work with Ollama or cloud providers.' },
      { q: 'Does local writing software send my text anywhere?', a: 'It depends on the app and the engine you choose. The Runs column shows Local or Hybrid, cloud engines send the text you select to the provider you choose, and downloads and update checks use the network (the makers of Lexicon and Cotabby say so). Read an app’s data and permission notes before you use it on personal mail or documents.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked in the picks above and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared): the guide to tools that turn PDFs and office files into text a model can read, useful when your writing starts from a document.',
      '[Local AI Writing, Email and Document Tools Compared](/power-local-llm/local-ai-writing-document-apps-compared): the table guide that compares office editors, résumé builders and email tools by documented features.',
      '[Replace Grammarly and Notion AI with a Local LLM](/power-local-llm/replace-grammarly-notion-ai-with-local): which small models can do the grammar and style work.',
      '[Best Local LLMs for Writing Emails and Business Documents](/local-llms/best-local-llms-business-writing): which models to run for business writing.',
      '[Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the list for general chat with a local model.',
      '[Best Local AI Notes Apps and Plugins](/power-local-llm/best-local-ai-notes-apps): the list for notes apps and Obsidian plugins.',
      '[Best Local AI Writing Apps for Mac](/power-local-llm/best-local-ai-writing-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Writing Apps for Windows](/power-local-llm/best-local-ai-writing-apps-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Writing assistant', 'Grammar checking', 'Email drafting'],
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
  slug: 'best-local-ai-writing-apps',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['writing-email'] },
  guideSlug: 'local-ai-writing-document-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
