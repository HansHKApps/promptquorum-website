// Local AI App Directory — Aftershoot: AI photo culling, editing and retouching desktop app for Mac and Windows (layer: desktop app, photo editing + photo management).
// Added 2026-12-24 from the owner's Group A list (not hands-on tested). Review: aftershoot-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: aftershoot.com (home incl. FAQ and price lines), /downloads/ (macOS v.2.27.0 Intel + M-chip, "Min. 4 core CPU and 8GB RAM, macOS Catalina or higher"; Windows v.2.26.0
// "Min. 4 core CPU and 8GB RAM Windows 8 or higher"; "Aftershoot is available on desktops only"), /changelog/ (Desktop App entries: v.2.26.0 Dec 21 2026, v.2.25.0 Oct 29 2026, v.2.23.3 Sep 21 2026,
// v.2.22.0 Aug 25 2026), /selects/ (AI Culling), /edit/ (AI Editing), /retouching/, /galleries/, /transparency-page/ (Data FAQ), /privacy-policy/, /terms-of-use/.
// Local/cloud (maker statements, attributed in the review): home FAQ "Aftershoot works locally on your computer ... Images are processed locally on your Windows/Mac, and are never stored on our servers.";
// privacy policy (6) "Most of Aftershoot's work on your photographs happens on your own computer", with images and edits leaving the computer only when "Help improve Aftershoot's AI" is on for an album,
// when a personal AI profile is built or updated, when a server-side feature (training AI profiles) is used, when a gallery is published in Aftershoot Galleries and when images are sent to support.
// "Help improve Aftershoot's AI": off unless turned on in the EEA/UK, on unless turned off elsewhere (privacy policy). Data FAQ: data stored on Google Cloud. Galleries = online product (10 GB storage start).
// The privacy policy page read says it is effective from 10 January 2027 and released with desktop app 2.28.0; the earlier version applies until the app is updated (not read).
// Prices (home FAQ, USD, read 2026-12-24): end-to-end plan (unlimited AI Culling, Editing, Retouching) from $45/month billed annually; Culling from $10/month (billed annually; $15/month monthly per /selects/),
// Editing from $30/month, Retouching from $20/month; 30-day trial with full access, no credit card. The pricing page (account.aftershoot.com/pricing) renders with JavaScript and could not be read.
// Terms: up to two devices per seat. Not open source (no public repository for the app). Platform roundups (step 4b): N/A, desktop-only, not an iOS/Android chat app.
// HQ: privacy policy names Aftershoot Inc., 16192 Coastal Hwy, Lewes, DE 19958, United States as responsible party (group company Aftershoot Private Limited in India develops and supports the service);
// terms are governed by Delaware law -> US. Footer reads "Aftershoot Pvt Ltd".
// Last upstream update: 2026-12-21 (Desktop App v.2.26.0 on /changelog/) -> NOT stale (3-month rule). The download page lists macOS 2.27.0 without a date.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aftershoot',
  name: 'Aftershoot',
  categories: ['editing-upscaling', 'photo-libraries'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the maker: culling, editing and retouching run on the computer; AI-profile training, "Help improve Aftershoot's AI" uploads and Galleries use Aftershoot's servers
  platforms: ['mac', 'win'], // download page: macOS (Intel and M-chip) and Windows; "available on desktops only"
  worksWith: ['Lightroom Classic', 'Capture One', 'Photo Mechanic', 'Adobe Bridge', 'macOS', 'Windows'], // selects page: "All integrations (LrC, C1, PM, Bridge)"
  engine: 'builtin', // the AI ships inside the app; the maker does not name its models
  license: 'Proprietary (closed source)', // no public repository; the site states no licence
  price: 'paid', // plans from $10/month (Culling) to $45/month (Culling + Editing + Retouching), billed annually; 30-day trial (aftershoot.com, 2026-12-24)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // download page: min. 4-core CPU and 8 GB RAM; home FAQ: preview rendering and retouching may not work reliably on Intel integrated graphics or GPUs under 2 GB VRAM
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'aftershoot.com',
  storeLinks: {
    web: 'https://aftershoot.com',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'aftershoot.com/downloads checked 2026-12-24: Download for Intel Macs / Download for M-Chips (v.2.27.0, macOS Catalina or higher) and Download for Windows (v.2.26.0); "Aftershoot is available on desktops only"; no terminal step shown; a trial needs no credit card per the home page',
  hqCountry: 'US',
  hqCountrySource: 'https://aftershoot.com/privacy-policy/', // names Aftershoot Inc., Lewes, DE 19958, United States as responsible; terms (aftershoot.com/terms-of-use/) are governed by Delaware law
  tagline: {
    en: 'AI photo culling, editing and retouching desktop app for Mac and Windows; the maker says it works on your computer, with cloud only for AI-profile training, Galleries and optional AI-improvement uploads; plans from $10 a month',
    de: 'Desktop-App für KI-Fotoauswahl, -Bearbeitung und -Retusche für Mac und Windows; laut Hersteller arbeitet sie auf Ihrem Computer, die Cloud dient nur für KI-Profil-Training, Galerien und optionale Uploads zur KI-Verbesserung; Tarife ab 10 $ im Monat',
    fr: 'Appli de bureau de tri, retouche et édition photo par IA pour Mac et Windows ; selon l’éditeur, elle travaille sur votre ordinateur, le cloud servant seulement à l’entraînement de profils IA, aux galeries et aux envois facultatifs pour améliorer l’IA ; forfaits dès 10 $ par mois',
    ja: 'Mac・Windows向けのAI写真セレクト・編集・レタッチ用デスクトップアプリ。開発元によると処理はお使いのコンピューター上で行われ、クラウドはAIプロファイルの学習、ギャラリー、任意のAI改善用アップロードのみ。プランは月10ドルから',
    zh: '适用于 Mac 和 Windows 的 AI 照片筛选、编辑和修饰桌面应用；据开发商称，处理在你的电脑上进行，云端仅用于 AI 配置文件训练、图库和可选的 AI 改进上传；套餐每月 $10 起',
    es: 'App de escritorio para selección, edición y retoque de fotos con IA para Mac y Windows; según el fabricante, trabaja en tu ordenador y la nube solo se usa para entrenar perfiles de IA, galerías y subidas opcionales para mejorar la IA; planes desde 10 $ al mes',
    pt: 'App de desktop para seleção, edição e retoque de fotos com IA para Mac e Windows; segundo o fabricante, trabalha no seu computador, e a nuvem só entra no treino de perfis de IA, nas galerias e em envios opcionais para melhorar a IA; planos a partir de US$ 10 por mês',
    ar: 'تطبيق سطح مكتب لاختيار الصور وتحريرها وتنقيحها بالذكاء الاصطناعي لأنظمة Mac وWindows؛ يقول المطوّر إنه يعمل على حاسوبك، ولا تُستخدم السحابة إلا لتدريب ملفات الذكاء الاصطناعي والمعارض ورفع اختياري لتحسين الذكاء الاصطناعي؛ الخطط من 10 دولارات شهريًا',
    ko: 'Mac, Windows용 AI 사진 선별·편집·보정 데스크톱 앱. 개발사에 따르면 처리는 내 컴퓨터에서 이루어지며 클라우드는 AI 프로파일 학습, 갤러리, 선택형 AI 개선 업로드에만 쓰입니다. 요금제는 월 10달러부터',
  },
  reviewSlug: 'aftershoot-review',
  pqReview: {
    date: '2026-12-24',
    version: '2.26.0', // Desktop App entry of 2026-12-21 on /changelog/; the download page lists macOS 2.27.0 without a date
    versionSourceUrl: 'https://aftershoot.com/changelog/',
  },
  verdict:
    'Best for working photographers who want AI culling, editing and retouching in one desktop app for Mac and Windows, with a flat subscription and, per the maker, processing on their own computer; limited by closed source, cloud use for AI-profile training, Galleries and an AI-improvement upload setting that is on by default outside the EU and UK, a per-device subscription, and speed and quality that PromptQuorum did not test.',
  compare: { objectRemoval: true, batch: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-21', // Desktop App v.2.26.0 changelog entry, read 2026-12-24
  lastUpstreamUpdateSource: 'https://aftershoot.com/changelog/',
}
