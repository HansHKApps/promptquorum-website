import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-writing-apps-for-windows/de'
import { copy as fr } from './best-local-ai-writing-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-writing-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-writing-apps-for-windows/zh'
import { copy as es } from './best-local-ai-writing-apps-for-windows/es'
import { copy as pt } from './best-local-ai-writing-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-writing-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-writing-apps-for-windows/ko'

// Sub-list of best-local-ai-writing-apps (wave 2): "which local AI writing app should I pick on Windows?"
// Picks chosen for Windows: own-window editor (Lexicon), Word add-in, Thunderbird add-on, Markdown editor, browser extension, novels, job applications, Word-format office suite;
// each verified on the maker's own page on 2026-12-26 (Reply Better AI names no OS on its page, Windows rests on Chrome's own built-in AI documentation).
// Not a filtered copy: three picks are new against the parent (Pagekin, Dossier, GenOffice), the order starts from where you write on Windows, and the reasons are Windows-specific (installers, signing, processor types).
// Overlap (checked 2026-12-26): parent best-local-ai-writing-apps (all computers), local-ai-writing-document-apps-compared (feature table), replace-grammarly-notion-ai-with-local (models for grammar work),
// best-local-ai-apps-for-windows (general chat), best-local-ai-writing-apps-for-mac (sibling). Linked, not repeated.
export const en: ListCopy = {
  title: 'Best Local AI Writing Apps for Windows: 8 Picks for Word, Email and Markdown',
  seoTitle: 'Best Local AI Writing Apps for Windows: 8 Picks to Try',
  metaDescription: 'Eight Windows writing apps that use a local model: Lexicon, GPTLocalhost, ThunderAI, Markra, Pagekin and more. Windows version, price and licence per app.',
  twitterDescription: 'Which local AI writing app should you pick on Windows? Eight apps for Word, email, Markdown and browser text, by installer, price and licence, with facts from the app records.',
  intro: 'Eight apps cover the main ways to write with a model on your own Windows PC: {app:lexicon}, {app:gptlocalhost}, {app:thunderai}, {app:markra}, {app:reply-better-ai}, {app:pagekin}, {app:dossier} and {app:genoffice}. This list is about writing on Windows, where several apps live inside Word, Thunderbird or the browser; for all computers see the [list for every computer](/power-local-llm/best-local-ai-writing-apps), and for the Mac the [Mac list](/power-local-llm/best-local-ai-writing-apps-for-mac). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged writing and email.',
  audience: 'Windows users who want to write, rewrite, proofread or draft email and documents with a model on their own PC instead of pasting text into a web chatbot',
  readTime: '8 min read',
  primaryTerm: 'local AI writing apps for Windows',
  targetKeywords: ['local ai writing app windows', 'offline ai writing assistant windows', 'grammarly alternative windows local', 'ai writing word windows ollama', 'rewrite text windows local ai', 'ai email reply thunderbird local', 'ollama writing app windows', 'free ai proofreader windows'],
  leadAnswerBlock: '**On Windows, start with Lexicon to proofread in its own window or GPTLocalhost to write in Word with your own model. Pick ThunderAI for email, Markra for Markdown, Reply Better AI for browser text, Pagekin for novels and Dossier for job applications.**',
  quickAnswer: {
    question: 'What is the best local AI writing app for Windows?',
    answer: 'It depends on where you write. Lexicon proofreads and rewrites in its own window, GPTLocalhost works inside Word, ThunderAI inside Thunderbird, Markra in Markdown files and Reply Better AI in browser text fields, while Pagekin and Dossier cover novels and job applications.',
    bullets: [
      'A free proofreader and rewriter in its own window: Lexicon, with Windows installers for x64, ARM64 and x86.',
      'Microsoft Word with your own model server: GPTLocalhost (Word 2016 or later).',
      'Email in Thunderbird: ThunderAI. Markdown with AI edits you approve: Markra. Browser text fields: Reply Better AI.',
      'A long novel in Chinese or English: Pagekin. Job-application documents: Dossier. Word-format files in a free office editor: GenOffice.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI writing apps for Windows are picked by where you write, installer type and price, with platforms, price and licence read from each app’s directory record.',
    plain: 'A writing app helps you write, rewrite, proofread or draft email. “Local” means the model runs on your own PC, or the app connects to a model server you run, instead of sending your text to a web service. Several of these apps can also use cloud models, so check the Runs column.',
    items: [
      'A free proofreader and rewriter in its own window: {app:lexicon}. Word with your own model server: {app:gptlocalhost}.',
      'Email in Thunderbird: {app:thunderai}. Markdown files with AI edits you approve: {app:markra}.',
      'Rewrites in browser text fields: {app:reply-better-ai}. A long novel in Chinese or English: {app:pagekin}.',
      'Job-application documents: {app:dossier}. Word-format files in a free office editor with an AI assistant: {app:genoffice}.',
      'General chat is a different job and has its own list: [Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows).',
    ],
  },
  which: {
    title: 'Which App for Which Situation on Windows',
    text: '**Decide first where you write, because on Windows most of these apps live inside one program, then check the installer and the Windows version.** This page covers Windows only; the [list for every computer](/power-local-llm/best-local-ai-writing-apps) and the [Mac list](/power-local-llm/best-local-ai-writing-apps-for-mac) cover the rest, and each line below names the app to try first.',
    items: [
      '**Proofread and rewrite in a free editor of its own:** {app:lexicon}, with installers for x64, ARM64 and x86 PCs.',
      '**Write inside Microsoft Word with your own model server:** {app:gptlocalhost}, which needs Word 2016 or later. **Open and save Word-format files in a free office editor:** {app:genoffice}.',
      '**Write and rewrite email inside Thunderbird:** {app:thunderai}.',
      '**Edit Markdown files and approve each AI change:** {app:markra}.',
      '**Rewrite drafts and write replies in browser text fields:** {app:reply-better-ai}.',
      '**Plan and draft a long novel in Chinese or English:** {app:pagekin}.',
      '**Write a résumé, cover letter or application email from your own profile:** {app:dossier}. For other Windows jobs see the [translation list for Windows](/power-local-llm/best-offline-translation-apps-for-windows), the [dictation list for Windows](/power-local-llm/best-offline-dictation-apps-for-windows) and the [assistants list for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'lexicon',
      role: 'Free Proofreader and Rewriter in Its Own Editor Window',
      bestFor: 'Proofreading, free, x64 and ARM64',
      why: '**Lexicon is a free, MIT-licensed writing app that proofreads and rewrites in its own editor window.** Its [README](https://github.com/AashishH15/Lexicon) lists Windows installers for x64, ARM64 and x86, local LanguageTool checks, rewrite tools with tone options, downloadable local models and optional Ollama or LM Studio servers.',
      skip: 'Skip it if you want suggestions inside Word or your mail program, because Lexicon is mainly its own window. The README also says the Windows installers are not code-signed, so SmartScreen may warn you.',
    },
    {
      slug: 'gptlocalhost',
      role: 'Word Add-In for Your Own Model Server',
      bestFor: 'Microsoft Word 2016 or later',
      why: '**GPTLocalhost is a Microsoft Word add-in that sends your text to a model server you run, such as Ollama or LM Studio.** [The maker’s site](https://gptlocalhost.com) names Word 2016 or later on Windows, lists OpenAI-compatible servers and cloud models with your own key as options, and describes a free tier with no sign-up and a one-time paid licence.',
      skip: 'Skip it if you do not write in Word, because it is an add-in, not an editor. [The maker’s site](https://gptlocalhost.com) says text goes to the provider you choose when you pick a cloud model, so keep a local server selected if that matters to you.',
    },
    {
      slug: 'thunderai',
      role: 'Free Thunderbird Add-On for Email Replies and Rewrites',
      bestFor: 'Email in Thunderbird on Windows',
      why: '**ThunderAI is a free, GPL-3.0 add-on that replies to, proofreads, rewrites, summarizes and translates email inside Thunderbird.** Its [README](https://github.com/micz/ThunderAI) needs Thunderbird 140.0 or later, installs from the Thunderbird add-ons site and lists Ollama, which runs locally, and OpenAI-compatible servers next to ChatGPT, the OpenAI API, Gemini and Claude; [Thunderbird](https://www.thunderbird.net/en-US/thunderbird/all/) itself offers a Windows download.',
      skip: 'Skip it if you do not use Thunderbird. The README says selected emails or text are sent to the AI provider you configure, so a cloud choice sends that text to its provider.',
    },
    {
      slug: 'markra',
      role: 'Free Markdown Editor With AI Edits You Approve',
      bestFor: 'Markdown files, installer or portable',
      why: '**Markra is a free, AGPL-3.0 Markdown editor that shows each AI edit for you to accept, reject or copy.** Its [README](https://github.com/markrahq/markra) lists a Windows installer and a portable build, names Ollama, many cloud providers and any OpenAI-compatible endpoint as AI options, and says files stay on disk by default.',
      skip: 'Skip it if you write in Word or in a mail program, because Markra edits Markdown files. Its AI options include cloud providers as well as Ollama, so check which one you configure.',
    },
    {
      slug: 'reply-better-ai',
      role: 'Free Browser Extension for Rewrites and Replies in Text Fields',
      bestFor: 'Browser text fields, Chrome or Firefox',
      why: '**Reply Better AI is a free browser extension that rewrites drafts and writes replies in text fields.** [The maker’s page](https://replybetterai.com) lists Chrome and other Chromium browsers such as Edge and Brave, plus Firefox, with Chrome’s on-device Gemini Nano, Ollama, LM Studio, Groq and OpenRouter as engines, and says it needs no account and has no analytics.',
      skip: 'Skip it if you write in Google Docs, which the maker’s page says is not supported. The page names no operating system, so the Windows fit rests on Chrome’s own [documentation](https://developer.chrome.com/docs/ai/get-started), which lists Windows 10 and 11 for its built-in AI and says the model is downloaded to the PC first.',
    },
    {
      slug: 'pagekin',
      role: 'Free Novel-Writing App With a Windows Installer',
      bestFor: 'Long novels in Chinese or English',
      why: '**Pagekin is a free desktop app for planning and drafting long novels chapter by chapter with a model you choose.** [The maker’s site](https://www.orz.md/ai-novel-writer) describes characters, outlines, chapter blueprints and drafts kept in a local project folder, and the [README](https://github.com/EthanYoQ/Pagekin) offers a Windows x64 setup file or a winget package, names Ollama and cloud providers and a GPL-3.0 licence.',
      skip: 'Skip it if you write in another language: [the data FAQ](https://github.com/EthanYoQ/Pagekin/blob/master/docs/guide/faq.en.md) says a book can be written in Chinese or English. The README also says the Windows installer is not code-signed and may show an unknown-publisher prompt.',
    },
    {
      slug: 'dossier',
      role: 'Free Desktop App for Résumés, Cover Letters and Application Emails',
      bestFor: 'Job applications, free, 64-bit',
      why: '**Dossier is a free, AGPL-3.0 desktop app that writes tailored résumés, cover letters and application emails from your own profile and keeps track of your applications.** [The maker’s page](https://dossier.aien.me) offers a Windows build for 64-bit Intel and AMD processors, keeps your data in one file on your computer, and lists Ollama, LM Studio, OpenAI-compatible APIs, Anthropic and Mistral as models.',
      skip: 'Skip it if you want general writing help, because it is built around job applications. The page says a hosted model receives the text it writes from and that the app is not signed yet, so Windows may ask before it opens.',
    },
    {
      slug: 'genoffice',
      role: 'Free Office Editor for Word-Format Files With an AI Assistant',
      bestFor: 'Word-format files, Windows 10 or later',
      why: '**GenOffice is a free, open-source office suite that opens and saves Word, Excel and PowerPoint files and adds an AI assistant.** Its [README](https://github.com/genspark-ai/genoffice) lists installers for Windows 10 or later on x64 and Arm, Markdown chips such as Polish, Make more concise, Expand and Fix grammar, and tracked changes you can roll back. The README also lists a custom slot for any OpenAI-compatible endpoint, local model servers included, next to the Genspark sign-in and your own keys for named providers.',
      skip: 'Skip it if you need the AI part to work without a network: the README says the AI features need a network connection, with either a Genspark sign-in or your own model API key, and PromptQuorum has not tried a local model with it. It also says analytics are on by default and can be switched off.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Where You Write, Windows Version, Installer and Where the Work Runs',
    items: [
      '**Decide where you write.** Lexicon, Pagekin, Dossier and GenOffice are windows of their own, Markra edits Markdown files, and GPTLocalhost, ThunderAI and Reply Better AI sit in Word, in Thunderbird or in the browser.',
      '**Check your Windows version and processor.** The makers state their own limits: GPTLocalhost needs Word 2016 or later, GenOffice Windows 10 or later, Pagekin and Dossier list x64 builds, and Lexicon and GenOffice also list Arm installers.',
      '**Look at how it installs.** The picks come as installers, a portable build, a winget package or a browser store, and the Lexicon and Pagekin READMEs say their Windows installers are not code-signed, so Windows may show a warning; download only from the links on the maker’s own pages.',
      '**Read what each app connects to.** ThunderAI works with the accounts already in Thunderbird, Dossier’s page names optional Gmail and Calendar links, and GenOffice offers a Genspark sign-in, so read each prompt before you allow it.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid. Hybrid apps can also send text to a cloud provider you configure, and some need a model server such as Ollama.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Writing and Email Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged writing and email and whose record lists Windows under platforms. It also contains hosted assistants, office editors and research tools where writing is one feature among several, so read the Runs column. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads or connects to carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the Windows versions and processors they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about writing quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. The picks cover different places to write, so the order is not a ranking.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting a Word add-in to work without Word.** GPTLocalhost needs Word 2016 or later, while Lexicon and Markra are editors of their own, so match the app to where you write.',
      '**Installing an app your PC cannot run.** [Pagekin’s README](https://github.com/EthanYoQ/Pagekin) and [Dossier’s page](https://dossier.aien.me) list x64 builds and the [GenOffice README](https://github.com/genspark-ai/genoffice) names Windows 10 or later, so check Settings, System, About first.',
      '**Assuming “local” covers the whole app.** Check the Runs column and the engine setting: the [ThunderAI README](https://github.com/micz/ThunderAI) says selected email text goes to the provider you configure, the GenOffice README says AI features need a network connection, and Dossier’s page says a hosted model receives the text it writes from.',
      '**Clicking through install warnings.** The [Lexicon](https://github.com/AashishH15/Lexicon) and Pagekin READMEs say their Windows installers are not code-signed and [Dossier’s page](https://dossier.aien.me) says the app is not signed yet, so install only from the links on the maker’s own pages and read each prompt.',
      '**Granting access without reading it.** Writing tools read what you type, a mail add-on works with your mail, and Dossier’s page names optional Gmail and Calendar links, so check which accounts an app wants and where your text goes when you configure a cloud model. This is general information, not legal or security advice.',
      '**Sending an AI draft unread.** A rewrite can change facts, names, tone or your own voice, so read the result before you send or publish it.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI writing app for Windows?', a: 'It depends on where you write. Lexicon is the free proofreader in its own window, GPTLocalhost the Word add-in, ThunderAI the Thunderbird add-on, Markra the Markdown editor and Reply Better AI the browser extension, while Pagekin, Dossier and GenOffice cover novels, job applications and Word-format files. The picks above give the reason for each.' },
      { q: 'Is there a local alternative to Grammarly on Windows?', a: 'Lexicon has a built-in proofreader: its [README](https://github.com/AashishH15/Lexicon) describes inline checks with a local LanguageTool, rewrite tools and downloadable local models, with Windows installers for x64, ARM64 and x86. The [GenOffice README](https://github.com/genspark-ai/genoffice) lists a “Fix grammar” chip, but its AI features need a network connection. For which models do the grammar work, see [Replace Grammarly and Notion AI with a Local LLM](/power-local-llm/replace-grammarly-notion-ai-with-local).' },
      { q: 'Which of these apps work with Microsoft Word?', a: 'GPTLocalhost is a Word add-in, and [its site](https://gptlocalhost.com) names Word 2016 or later on Windows. GenOffice opens and saves Word-format files in an editor of its own, not inside Word. The other picks are editors, an email add-on, a browser extension or apps of their own.' },
      { q: 'Will Windows warn me when I install these apps?', a: 'It may. The READMEs of [Lexicon](https://github.com/AashishH15/Lexicon) and [Pagekin](https://github.com/EthanYoQ/Pagekin) say their Windows installers are not code-signed, Lexicon’s README mentions SmartScreen, and [Dossier’s page](https://dossier.aien.me) says the app is not signed yet, so Windows may ask before it opens. Install only from the links on the makers’ pages and read each prompt.' },
      { q: 'Which of these apps run on a Windows PC with an Arm processor?', a: 'It depends on the app. Lexicon’s README lists ARM64 installers and GenOffice lists Windows Arm installers, Pagekin and Dossier list x64 builds, and the maker pages of the other picks name no processor type, so check before you install.' },
      { q: 'Which of these Windows writing apps are free?', a: 'Lexicon, ThunderAI, Markra, Reply Better AI, Pagekin, Dossier and GenOffice are listed as free. GPTLocalhost is freemium: its maker describes a free tier with no sign-up and a one-time paid licence. Cloud models you connect are billed by their providers.' },
      { q: 'Do these apps send my text anywhere, and do they need my mail account?', a: 'It depends on the app and the engine you choose. The Runs column shows Local or Hybrid, cloud engines send the text you select to the provider you choose, and model downloads and update checks use the network. ThunderAI works inside Thunderbird, which already holds your accounts, Dossier’s page names Gmail and Calendar as optional, and GenOffice offers a Genspark sign-in, so check each page before you use personal mail or documents. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Chrome built-in AI documentation](https://developer.chrome.com/docs/ai/get-started): the platforms for Chrome’s built-in model, mentioned for Reply Better AI.',
      '[Thunderbird downloads](https://www.thunderbird.net/en-US/thunderbird/all/): the platforms Thunderbird is offered for.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Writing, Email and Document Tools Compared](/power-local-llm/local-ai-writing-document-apps-compared): the table guide that compares office editors, résumé builders and email tools by documented features.',
      '[Best Local AI Writing Apps](/power-local-llm/best-local-ai-writing-apps): the parent list with picks for every computer, and the [Mac list](/power-local-llm/best-local-ai-writing-apps-for-mac) as its sibling.',
      '[Replace Grammarly and Notion AI with a Local LLM](/power-local-llm/replace-grammarly-notion-ai-with-local): which small models can do the grammar and style work.',
      '[Best Local LLMs for Writing Emails and Business Documents](/local-llms/best-local-llms-business-writing): which models to run for business writing.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): the list for notes and Markdown vaults.',
      '[Best Offline Translation Apps for Windows](/power-local-llm/best-offline-translation-apps-for-windows) and [Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): the neighbour lists for translating text and typing by voice.',
      '[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows) and [Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): assistants and general chat on Windows.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Writing assistant', 'Windows', 'Email drafting'],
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
  slug: 'best-local-ai-writing-apps-for-windows',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-writing-apps',
  // Table excludes proposed (reported to the orchestrator): loyal-ai (invite-only, Windows in beta), open-science-desktop (research workbench), onlyoffice-docs (self-hosted document server, not a Windows writing app), rowboat and gaia (personal assistants for mail and meetings), flymd (Markdown editor in the notes category), beetroot (clipboard manager) and text-generator (an Obsidian plugin, not a Windows app).
  roundup: { cats: ['writing-email'], plat: 'win', exclude: ['loyal-ai', 'open-science-desktop', 'onlyoffice-docs', 'text-generator', 'rowboat', 'gaia', 'flymd', 'beetroot'] },
  guideSlug: 'local-ai-writing-document-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
