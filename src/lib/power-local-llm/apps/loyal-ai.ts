// Local AI App Directory — Loyal (formerly Underdog) by Loyal AI (Automaton Research Inc. dba Loyal AI): private personal AI app for Mac and Windows (beta) that runs its own small models on the computer (layer: personal assistant / email / meeting notes / dictation)
// Added 2026-12-22 from the owner's list ("Underdog", given as underdog.ai; the product is now branded Loyal at loyal.ai). Review: loyal-ai-review. Not hands-on tested. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: loyal.ai and underdog.ai block automated readers (Cloudflare 403), so the maker's own pages were read from Internet Archive copies (web.archive.org snapshots dated 2026-12-12 to 2026-12-19):
//   loyal.ai home (2026-12-19), /privacy (effective 2026-12-04), /terms (effective 2026-12-16), /security (page text "Updated 30 October 2026"), /pricing (2026-12-17), /ship (release notes, 2026-12-15), /windows (2026-12-12), /download (2026-12-14), /saluki, /team;
//   plus the maker's Hugging Face org LoyalAI (HF API + READMEs of Underdog-Woof-4B-1.1, Underdog-Saluki-27B-1.0, Underdog-Poodle-4B, Underdog-Bark-3.0, underdog-llama-server, loyal-6gb). Secondary articles (digg, TechCrunch, blogs) were NOT used for facts.
// Notes:
// - Locality 'local': the maker says every model runs on the user's computer ("100% local intelligence"), "no third-party AI service", no server-side AI (privacy policy). Mail syncs directly with the user's mail provider; the optional daily usage counts, check-in and feedback go to the maker (privacy policy). Not verified by PromptQuorum (no network capture, no hands-on test).
// - Access: free, invite-only beta ("Invite-only beta" on the home page; the download page asks for an invite email or link). Mac app needs a Mac with Apple silicon; Windows is a beta for 64-bit PCs; iPhone/iPad "coming soon"; Android and Linux announced. platforms lists only what is offered now.
// - Version 1.4.21 (Mac, build 185, 2026-10-29) is the newest release note on loyal.ai/ship. The same page's text on /security says "Mac app 1.2" (page updated 2026-10-30) and the ship feed has no entry after 2026-11-06 although the product was renamed to Loyal by 2026-12-12, so newer builds probably exist that the notes do not show. Stated plainly in the review.
// - Price: free (terms: "Loyal is free", "If that ever changes, we'll tell you clearly before charging anyone"); the pricing page's $1,999/month plan is a joke the page labels as such. Revenue: the FAQ says the maker takes "a tiny bit" of purchases made through Loyal with Link (agent shopping with one-time cards).
// - Licence: app = proprietary (terms: personal licence to install and run on your Macs, no reverse engineering, "downloads are for members, so please don't redistribute the builds"). Models: Underdog Woof, Saluki, Bark: CC BY-NC 4.0 (non-commercial; commercial use needs a separate licence from license@conway.tech); Loyal 6GB and Pack of Pups: Apache-2.0; llama-server build: MIT.
// - HQ: UNSET. Privacy policy, terms and security page name no country, address, governing law or authority; footer says only "Automaton Research Inc. dba Loyal AI". A licence line on Hugging Face names "Conway Research" / license@conway.tech. No clear country -> flag left unset (ask Hans).
// - Compare: speech-to-text segment attributes not stated clearly for the app (Bark 3.0 card lists English only for the model) -> left unset.
// Last upstream update: 2026-10-29 (release 1.4.21 on loyal.ai/ship) -> NOT stale (54 days). Later maker activity exists (privacy policy 2026-12-04, terms 2026-12-16, new models on Hugging Face 2026-12-16/17) but is not an app release.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'loyal-ai',
  name: 'Loyal (formerly Underdog)',
  categories: ['personal-assistants', 'writing-email', 'meeting-notes', 'dictation'],
  interfaces: ['desktop'],
  locality: 'local', // per the maker: models run on the user's computer, no third-party AI service, no server-side AI (privacy policy effective 2026-12-04); mail syncs straight with the user's provider
  platforms: ['mac', 'win'], // Mac with Apple silicon (invite-only) and a Windows beta for 64-bit PCs; iPhone and iPad "coming soon", Android and Linux announced
  worksWith: ['Gmail', 'Google Calendar', 'Microsoft mail and calendar', 'Chrome', 'Hugging Face models', 'MCP'], // named on loyal.ai home, /windows, /privacy and /terms ("local MCP")
  engine: 'builtin', // own small models (Poodle, Woof, Saluki, Bark) are downloaded and run by the app via llama.cpp and MLX
  license: 'Proprietary (closed source)', // terms: personal licence to install and run; no repository for the app; model weights CC BY-NC 4.0 / Apache-2.0 on Hugging Face
  price: 'free', // terms and pricing page: free; invite-only beta
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Mac with Apple silicon; model downloads range from 3.1 GB (Poodle 4B) to 7.89 GB (Saluki 27B); the Saluki page says it runs on a 16 GB laptop
  stars: null, // no public repository for the app
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'audio', 'chat'],
  url: 'loyal.ai',
  storeLinks: {
    web: 'https://loyal.ai',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'loyal.ai/download (archived copy 2026-12-14): invite-only sign-in ("Enter your email. If you\'re invited, we\'ll send a sign-in code"), then a signed and notarized Mac build per loyal.ai/security. loyal.ai/windows (2026-12-12): Windows beta, "Sign in to download", members only. Not an open download; the only route is the invite.',
  lastUpstreamUpdate: '2026-10-29',
  lastUpstreamUpdateSource: 'https://loyal.ai/ship',
  pqReview: { date: '2026-12-22', version: '1.4.21', versionSourceUrl: 'https://loyal.ai/ship' },
  tagline: {
    en: 'Free, invite-only personal AI for Mac (Windows in beta) that, according to the maker, runs its own small models on your computer to handle email, calendar, meeting notes and dictation; formerly called Underdog',
    de: 'Kostenlose KI-Assistenz für Mac (Windows als Beta) nur auf Einladung, die laut Hersteller eigene kleine Modelle auf Ihrem Rechner ausführt und E-Mail, Kalender, Meeting-Notizen und Diktat übernimmt; früher Underdog genannt',
    fr: 'IA personnelle gratuite, sur invitation, pour Mac (Windows en bêta) qui, selon l’éditeur, exécute ses propres petits modèles sur votre ordinateur pour gérer e-mails, agenda, notes de réunion et dictée ; anciennement appelée Underdog',
    ja: 'Mac向け（Windowsはベータ）の無料・招待制パーソナルAI。メーカーによると独自の小型モデルをパソコン上で動かし、メール、カレンダー、会議メモ、音声入力を扱います。旧名はUnderdogです',
    zh: '仅限受邀使用的免费个人 AI，适用于 Mac（Windows 为测试版）；据开发方介绍，它在你的电脑上运行自有小模型，处理邮件、日历、会议纪要和语音输入；原名 Underdog',
    es: 'IA personal gratuita, solo con invitación, para Mac (Windows en beta) que, según el desarrollador, ejecuta sus propios modelos pequeños en tu ordenador para gestionar correo, calendario, notas de reuniones y dictado; antes llamada Underdog',
    pt: 'IA pessoal gratuita, só por convite, para Mac (Windows em beta) que, segundo o desenvolvedor, executa seus próprios modelos pequenos no seu computador para cuidar de e-mail, agenda, notas de reunião e ditado; antes chamada Underdog',
    ar: 'مساعد ذكاء اصطناعي شخصي مجاني بدعوة فقط لنظام Mac (وWindows بنسخة تجريبية) يشغّل بحسب المطوّر نماذجه الصغيرة الخاصة على حاسوبك للتعامل مع البريد والتقويم ومحاضر الاجتماعات والإملاء؛ كان يُسمّى سابقًا Underdog',
    ko: 'Mac용(Windows는 베타) 무료 초대제 개인 AI로, 개발사에 따르면 자체 소형 모델을 내 컴퓨터에서 실행해 이메일, 캘린더, 회의 노트, 받아쓰기를 처리합니다. 예전 이름은 Underdog입니다',
  },
  compare: {  }, // speech-to-text segment attributes not stated clearly on the pages read; missing key = not stated, never false
  mcpSupport: true, // terms name "local MCP" among the setup items the user turns on; not tested
  verdict: 'Best for Mac users who can get an invite and want a free assistant for email, calendar, meeting notes and dictation whose models, according to the maker, run on the computer; limited by invite-only access, closed source, an unclear release trail after 29 October 2026, non-commercial licences on the model weights, and privacy and security statements PromptQuorum could not check.',
  reviewSlug: 'loyal-ai-review',
  lastVerifiedDate: '2026-12-22',
}
