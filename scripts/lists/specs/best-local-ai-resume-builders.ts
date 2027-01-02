import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-resume-builders/de'
import { copy as fr } from './best-local-ai-resume-builders/fr'
import { copy as ja } from './best-local-ai-resume-builders/ja'
import { copy as zh } from './best-local-ai-resume-builders/zh'
import { copy as es } from './best-local-ai-resume-builders/es'
import { copy as pt } from './best-local-ai-resume-builders/pt'
import { copy as ar } from './best-local-ai-resume-builders/ar'
import { copy as ko } from './best-local-ai-resume-builders/ko'

// Resume builders (2027-01-02, owner request). Question answered: "which local AI resume builder do I pick?"
// To add a tool: add a pick in all 9 copies, add its slug to roundup.include, move the count (9) up, regenerate.
export const en: ListCopy = {
  title: 'Best Local AI Resume Builders: 9 Picks for Writing and Tailoring',
  seoTitle: 'Best Local AI Resume Builders: 9 Free Picks Compared',
  metaDescription: 'Build and tailor your resume with a local model: nine tools, from Reactive Resume to ApplyJin, compared by use, platform, licence and data flow.',
  twitterDescription: 'Nine resume builders that can work with a local model, and which one to pick for your task.',
  intro: 'Pick {app:reactive-resume} to design and write a resume, {app:resume-matcher} to tailor it to each job ad, {app:dossier} to run a whole job search, {app:resuma} for a desktop app, {app:applire} to turn old CVs into a CV and cover letter, {app:destbreso-cv-generator} for many versions from one career record and {app:applyjin} for non-commercial work from a terminal. Use {app:jadeai} for a desktop editor and {app:career-ops} inside an AI coding tool. All nine are free to use; eight are open source, while ApplyJin is source-available for non-commercial use only. Each can use a model on your own computer when you run it yourself and set it up that way. JadeAI’s documentation names OpenAI-compatible servers, not Ollama. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} resume builders in our directory.',
  audience: 'Job seekers who want AI help with a resume or cover letter and want to keep the text on their own computer',
  readTime: '9 min read',
  primaryTerm: 'local AI resume builder',
  targetKeywords: ['local ai resume builder', 'resume builder ollama', 'self-hosted resume builder', 'open source ai resume builder', 'free ai resume builder no cloud', 'local llm resume tailoring', 'offline resume builder'],
  leadAnswerBlock: '**The best local AI resume builder for most people is Reactive Resume for writing and design. Pick Resume Matcher to tailor one master resume to each job ad, and Dossier to keep tailoring, cover letters and application tracking together.**',
  quickAnswer: {
    question: 'What is the best local AI resume builder?',
    answer: 'Reactive Resume is our pick for building the resume itself and Resume Matcher for tailoring it to a job ad. Dossier manages a whole job search, Resuma is a desktop app, Applire writes a CV and cover letter from old CVs, CV Generator makes versions from one record and ApplyJin suits non-commercial terminal users. JadeAI is a desktop editor, and Career-Ops runs inside an AI coding tool.',
    bullets: [
      'Write and design a resume: Reactive Resume (free, MIT; online, iOS, Android or self-hosted).',
      'Tailor it to each job ad: Resume Matcher (free, Apache-2.0; you run it yourself).',
      'Run a job search: Dossier (free, AGPL-3.0; Windows, Linux or self-hosted).',
      'Desktop app with its own local model: Resuma (free, GPL-3.0; Windows, macOS, Linux).',
      'CV and cover letter from old CVs: Applire (free, AGPL-3.0; Mac, Windows or self-hosted; beta).',
      'Many versions from one record: CV Generator by destbreso (free, MIT; web or self-hosted).',
      'Terminal assistant for non-commercial use: ApplyJin (CC BY-NC 4.0, source-available).',
      'Edit on your desktop: JadeAI (free, Apache-2.0; Mac, Windows or Docker).',
      'Work in an AI coding tool: Career-Ops (free, MIT; Mac, Windows, Linux).',
      'To keep the text on your machine, self-host and connect a local model.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Reactive Resume builds the resume, Resume Matcher tailors it and Dossier manages the search; Resuma, Applire, CV Generator, ApplyJin, JadeAI and Career-Ops cover other ways of working, and each can use a local model; for JadeAI that means an OpenAI-compatible server.',
    plain: 'A local AI resume builder helps you write or adapt a resume with a language model that runs on your own computer, so the text need not go to a cloud AI service. That holds only when you run the app yourself and connect a local model.',
    items: [
      'Writing, templates and export: {app:reactive-resume}.',
      'One master resume, one tailored copy per job ad: {app:resume-matcher}.',
      'Tailored documents plus application tracking: {app:dossier}.',
      'A desktop program with encrypted resume files: {app:resuma}.',
      'CV and cover letter built from your old CVs: {app:applire}.',
      'One career record, a tailored CV per job: {app:destbreso-cv-generator}.',
      'Tailoring from a terminal, non-commercial use: {app:applyjin}.',
      'Desktop editor with a one-page PDF export: {app:jadeai}.',
      'Job search from a terminal with your AI coding tool: {app:career-ops}.',
      'With a cloud provider, your resume text is sent to that provider.',
    ],
  },
  which: {
    title: 'Which Resume Builder for Which Job',
    text: '**Pick by the task that takes you the most time.** Each line names the app to try first.',
    items: [
      '**Making a good-looking resume from scratch:** {app:reactive-resume}.',
      '**Adapting an existing resume to many job ads:** {app:resume-matcher}.',
      '**Keeping postings, documents and application status together:** {app:dossier}.',
      '**Working in a normal desktop program:** {app:resuma}.',
      '**Turning several old CVs into a CV and cover letter for one ad:** {app:applire}.',
      '**Keeping one complete career record and making a version per job:** {app:destbreso-cv-generator}.',
      '**Scripting your applications for non-commercial use:** {app:applyjin}.',
      '**Editing a resume in a Mac or Windows app:** {app:jadeai}.',
      '**Scoring job ads and drafting a CV from a terminal:** {app:career-ops}.',
      '**Working in a browser or on a phone without a server:** {app:reactive-resume} has a hosted service; it stores your documents on the operator’s servers.',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: 'Resume and Cover-Letter Builder With Templates',
      bestFor: 'Writing and designing the resume',
      why: '**Reactive Resume is a free, MIT-licensed builder for resumes and cover letters.** Its [README](https://github.com/reactive-resume/reactive-resume) lists live PDF preview, 18 templates, PDF, Word, Markdown and JSON export, job-posting keyword checks and an application tracker. The AI assistant is optional and can use Ollama or another provider you connect.',
      skip: 'Skip it if you want AI built in: you connect a model yourself. For local use, self-host it, because the [privacy policy](https://docs.rxresu.me/legal/privacy-policy) (read 23 December 2026) describes a hosted service that stores your account and documents.',
    },
    {
      slug: 'resume-matcher',
      role: 'Tailoring One Resume to Each Job Ad',
      bestFor: 'Tailoring to many job ads',
      why: '**Resume Matcher rewrites a copy of your master resume for each job you apply to.** It also writes cover letters and exports PDF, according to its [repository](https://github.com/srbhr/Resume-Matcher). The [1.4.0 release notes](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) describe a fact check that drops a rewrite which adds or loses a number, name, tool or skill.',
      skip: 'Skip it if you do not want to use Docker or run from source. According to the [maker’s article](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) (read 2 January 2027), resume content is stored unencrypted on your machine, and a cloud provider receives the whole resume including contact details.',
    },
    {
      slug: 'dossier',
      role: 'Job Search Workspace With Tailored Documents',
      bestFor: 'Running a whole job search',
      why: '**Dossier drafts tailored resumes and cover letters and tracks your applications.** According to the [project](https://github.com/AienTech/dossier), it shows which requirements of a posting your profile covers and drafts only from facts in your profile. It works with Ollama or LM Studio.',
      skip: 'Skip it if you need a Mac desktop app or a non-English interface: the desktop app is for Windows and Linux. With a hosted model, [resume import sends the whole file text](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) to it.',
    },
    {
      slug: 'resuma',
      role: 'Desktop Resume Builder With Encrypted Files',
      bestFor: 'A desktop app with a local model',
      why: '**Resuma is a free, GPL-3.0 desktop resume builder that keeps your resume files encrypted on your computer.** According to its [privacy policy](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), the default model runs on your computer through llama.cpp, and Ollama, LM Studio or a cloud API are options. The [README](https://github.com/nikolchaa/resuma) lists tailoring to a job ad, four templates and PDF and plain-text export.',
      skip: 'Skip it if you need cover letters or want to import an old PDF or Word resume: we found no such function in the sources read on 2 January 2027. The [website](https://resuma.download/) states 8 GB of RAM as the minimum for local AI.',
    },
    {
      slug: 'applire',
      role: 'CV and Cover Letter From Your Old CVs',
      bestFor: 'CV and letter from old CVs',
      why: '**Applire turns your old CVs and a job ad into a CV and cover letter.** According to the [project](https://github.com/Applire/Applire), it asks about what is missing and shows what each line rests on, and its [architecture document](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md) says employers and dates are copied from your profile, not written by the model. It is free under AGPL-3.0 and works with Ollama or a cloud model.',
      skip: 'Skip it if you want finished software or another language than German or English: it is a beta. The [maker says](https://github.com/Applire/Applire#which-ai) it has not measured models running on your own computer, and that you should read everything before you send it.',
    },
    {
      slug: 'destbreso-cv-generator',
      role: 'One Career Record, a Tailored CV per Job',
      bestFor: 'Many versions from one record',
      why: '**CV Generator keeps your career history in one record and writes a tailored CV from it for each job.** According to its [README](https://github.com/destbreso/cv-generator), it is MIT-licensed, has 18 templates and can generate in 13 languages. You can use the hosted site or run your own copy with Ollama.',
      skip: 'Skip it if you want a local model without running anything yourself: according to the [privacy policy](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), the hosted site offers cloud providers only and your CV data passes through the app’s API route to the provider you choose. Ollama works on your own copy, started from a terminal, and no cover-letter function is listed.',
    },
    {
      slug: 'applyjin',
      role: 'Job Application Assistant You Run From a Terminal',
      bestFor: 'Non-commercial use from a terminal',
      why: '**ApplyJin tailors a resume and drafts a cover letter for each job ad from a career record you enter once.** According to the [project](https://github.com/shamiquekhan/ApplyJin), you run it yourself with a local model through Ollama or vLLM, or with a cloud service, and you click submit yourself.',
      skip: 'Skip it for commercial use: its [CC BY-NC 4.0 licence](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) is source-available for non-commercial use, not open source. The [shipped model chain](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) tries Gemini first if a key is set, so leave cloud keys empty for local use. Setup needs a terminal.',
    },
    {
      slug: 'jadeai',
      role: 'Desktop Resume Editor With Templates',
      bestFor: 'Editing on Mac or Windows',
      why: '**JadeAI is a free, Apache-2.0 resume editor with installers for Mac and Windows and a Docker image.** Its [README](https://github.com/LingyiChen-AI/JadeAI) lists 50 templates, drag-and-drop editing, a one-page PDF export, job-ad matching, cover letters and mock interviews.',
      skip: 'Skip it if you need a documented Ollama setup: the [README](https://github.com/LingyiChen-AI/JadeAI) names OpenAI-compatible endpoints. It also says the installers are not signed, so macOS and Windows warn at the first start (read 2 January 2027).',
    },
    {
      slug: 'career-ops',
      role: 'Job Search Agent Inside an AI Coding Tool',
      bestFor: 'Screening many job ads from a terminal',
      why: '**Career-Ops is a free, MIT-licensed set of prompts and scripts that scores a job ad against your CV.** According to its [README](https://github.com/career-ops-hq/career-ops), it drafts a tailored CV and cover letter, and you press Submit yourself. It runs in tools such as Claude Code or Codex and can use Ollama.',
      skip: 'Skip it if you want a point-and-click app: setup needs a terminal, Node.js and an AI coding tool. What that tool reads, your CV included, goes to its model provider, per the [README](https://github.com/career-ops-hq/career-ops).',
    },
  ],
  table: { title: 'Comparison of the 9 Picks', text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.' },
  how: {
    title: 'How to Choose',
    items: [
      '**Decide where the text may go.** For a fully local setup, run the app yourself and connect Ollama or another local server, or use Resuma’s local model.',
      '**Check your computer.** The [Dossier provider guide](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) suggests a 7B model with about 6 GB of memory and calls its suggestions not yet benchmarked.',
      '**Check the export format you need.** Some application forms ask for Word, not PDF.',
      '**Read every AI edit.** Check dates, employers, numbers and skills before you send anything.',
    ],
  },
  all: { title: 'All Resume Builders in the Directory', text: 'The table lists all {N} resume builders with a PromptQuorum review, in alphabetical order.' },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there.',
      'The picks follow each maker’s website, README or documentation, and are chosen by the task each app is built for. PromptQuorum did not install or test these apps, so it makes no claim about writing quality, hiring-software results or speed. The sources for Resuma, Applire, CV Generator and ApplyJin were read on 2 January 2027.',
      'An app is only listed with its own PromptQuorum review. The picks are not ranked against each other.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Thinking a free app means a local model.** The model you connect decides where your text goes.',
      '**Sending AI text unread.** A model can add skills or numbers that are not true.',
      '**Putting a self-hosted tool on the open internet.** Resume Matcher has no login, according to its [1.4.0 notes](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0); keep it on your own machine.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI resume builder?', a: 'Reactive Resume for building and designing the resume, Resume Matcher for tailoring it to job ads and Dossier for managing a job search. The choice depends on which of these tasks you need most.' },
      { q: 'Can I write a resume with AI without uploading it to a cloud?', a: 'Yes. Run one of these apps on your own computer or server and use a local model, for example one served by Ollama. With CV Generator this needs your own copy, and with ApplyJin you leave the cloud keys empty. If you choose a cloud provider or a hosted service, your text leaves your computer.' },
      { q: 'Are these resume builders free?', a: 'All nine can be used without paying for the app. Eight are listed as open source; ApplyJin is source-available under CC BY-NC 4.0, so commercial use needs a separate licence from its author. Hosting a server or using a paid AI provider can cost money.' },
      { q: 'Which local model do I need?', a: 'Resume Matcher’s maker lists Llama 3.2 as one Ollama option, and Dossier’s provider guide suggests qwen2.5:7b with about 6 GB of memory. Neither is a tested minimum from PromptQuorum.' },
      { q: 'Will an AI resume builder get me past hiring software?', a: 'No tool can promise that. Keyword checks show gaps between your resume and a job ad; the decision stays with the employer.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[Reactive Resume README](https://github.com/reactive-resume/reactive-resume): features, licence and AI providers.',
      '[Resume Matcher repository](https://github.com/srbhr/Resume-Matcher): features, setup and licence.',
      '[Dossier repository](https://github.com/AienTech/dossier): features, platforms and privacy notes.',
      '[Resuma privacy policy](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md) and [README](https://github.com/nikolchaa/resuma): local model, encryption and features.',
      '[Applire repository](https://github.com/Applire/Applire): features, setup and model guidance.',
      '[CV Generator privacy policy](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md): hosted site and local Ollama use.',
      '[ApplyJin repository](https://github.com/shamiquekhan/ApplyJin): features, licence and model configuration.',
      '[JadeAI repository](https://github.com/LingyiChen-AI/JadeAI): features, installers and licence.',
      '[Career-Ops repository](https://github.com/career-ops-hq/career-ops): features, setup and data flow.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI Writing, Email and Document Tools Compared](/power-local-llm/local-ai-writing-document-apps-compared): feature table for writing tools.',
      '[Reactive Resume review](/power-local-llm/reactive-resume-review): setup, privacy and limits.',
      '[Resume Matcher review](/power-local-llm/resume-matcher-review): data flow and setup.',
      '[Dossier review](/power-local-llm/dossier-review): what to check before installing.',
      '[Resuma review](/power-local-llm/resuma-review): setup and encryption.',
      '[Applire review](/power-local-llm/applire-review): evidence checks and data flow.',
      '[CV Generator review](/power-local-llm/destbreso-cv-generator-review): hosted site or your own copy.',
      '[ApplyJin review](/power-local-llm/applyjin-review): configuration and licence.',
      '[JadeAI review](/power-local-llm/jadeai-review): install and data flow.',
      '[Career-Ops review](/power-local-llm/career-ops-review): setup, models and data flow.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Resume builder', 'Local AI', 'Ollama'],
  labels: { facts: 'Facts from the app record', price: 'Price', platforms: 'Platforms', licence: 'Licence', runs: 'Runs', lastUpdate: 'Last update', notDated: 'no dated update recorded', readReview: 'Read the review', selfHosted: 'Self-hosted', quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.', colApp: 'App', colBestFor: 'Best for' },
}

export const spec: ListSpec = {
  slug: 'best-local-ai-resume-builders',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: [], include: ['reactive-resume', 'resume-matcher', 'dossier', 'resuma', 'applire', 'destbreso-cv-generator', 'applyjin', 'jadeai', 'career-ops'] },
  guideSlug: 'local-ai-writing-document-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
