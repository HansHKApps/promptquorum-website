// Local AI App Directory — ON1 Photo RAW (layer: RAW photo editor and organizer for Mac and Windows with AI tools; AI runs on the computer, optional cloud rendering and a cloud-only Restore AI in the MAX edition, so hybrid).
// Added 2026-12-24 from the owner's Group A list (the list entry is only a pointer, not a source). NOT hands-on tested. Review: on1-photo-raw-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: on1.com/products/photo-raw (+ /features/ and /buy/), the press release "ON1 Releases Photo RAW 2027" (on1.com/press/on1-releases-photo-raw-2027/, 2026-11-02),
// blogs on1.com/blog/on1-photo-raw-2027-available-now, /introducing-on1-photo-raw-2027-... (published 2026-09-08, updated 2026-11-03), /on1-photo-raw-2027-1-free-update (2026-12-17), /the-best-ai-photo-editors (updated 2026-11-10),
// /how-generative-ai-is-revolutionizing-photography-new-tools-in-on1-photo-raw-2025 (2024-09-17), terms (on1.com/company/terms/), privacy (on1.com/company/privacy/).
// Local vs cloud (maker statements, attributed in the review): "AI engines run locally" and "full offline functionality" for desktop editors including ON1 Photo RAW (maker's blog FAQ); AI Culling Assistant "runs locally on your computer" (MAX only);
// Generative Eraser/Crop: 2024 post says "run them locally on your computer or use a cloud-based option"; 2027 pages describe "optional cloud-based AI rendering" for MAX owners and subscribers; Restore AI (MAX only) "uses cloud processing",
// models "too large to run efficiently on desktop GPUs". The maker's system requirements list internet for installation, ON1 Cloud Sync, activation, update checks, content downloads and tutorials.
// Prices (maker, USD): press release 2026-11-02 Photo RAW one-time $99.99, Photo RAW MAX one-time $169.99; buy page read 2026-12-24 lists MAX yearly $89.99 and Photo Studio yearly $179.99 as regular prices next to a time-limited holiday sale (not typed in the text).
// Licence: proprietary closed source (terms of use). HQ: ON1, Inc., Portland, OR; terms governed by the laws of the State of Oregon, USA -> US.
// Last upstream update: Photo RAW 2027.1 free update, blog post dated 2026-12-17 -> 7 days, NOT stale. Platform roundups (step 4b): N/A, tile lists mac + win only (the maker also ships a separate ON1 Photo RAW for Mobile app, not covered here).
// No compare block: editing-upscaling / photo-libraries have no comparison segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'on1-photo-raw',
  name: 'ON1 Photo RAW',
  categories: ['editing-upscaling', 'photo-libraries'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the maker: AI tools run on the computer; optional cloud rendering for Generative Eraser/Crop and cloud-only Restore AI (MAX edition)
  platforms: ['mac', 'win'], // system requirements: macOS 13 or later, Windows 11 (x86 or ARM)
  worksWith: ['Photoshop', 'Lightroom', 'macOS', 'Windows'], // MAX edition: plugin support for Adobe Photoshop, Lightroom and other editors (maker blog)
  engine: 'builtin', // the AI models ship inside the app (NoNoise AI, Resize AI, Tack Sharp AI, Super Select and others named by the maker)
  license: 'Proprietary (closed source)', // terms of use; no public source repository
  price: 'paid', // one-time purchase from $99.99 (Photo RAW 2027) or yearly subscription (MAX $89.99/yr, Photo Studio $179.99/yr), maker pages read 2026-12-24
  hardware: { ramGb: 8, vramGb: 4, cpuOnly: false }, // system requirements: minimum 8 GB RAM (16 GB if shared with the GPU), GPU with 4 GB VRAM (Metal / DirectX 12 and DirectML), recommended 32+ GB RAM and 8 GB VRAM
  stars: null, // closed source, no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'on1.com/products/photo-raw',
  storeLinks: {
    web: 'https://www.on1.com/products/photo-raw',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'on1.com/products/photo-raw checked 2026-12-24: desktop app for Mac and Windows, Photo RAW 2027 "Now Available", system requirements list a 6 GB installation and internet for installation and activation; no terminal step shown. PromptQuorum did not download or run the installer.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.on1.com/company/terms/', // terms of use: ON1, Inc.; governed by the laws of the State of Oregon, USA; press release dateline Portland, OR
  tagline: {
    en: 'RAW photo editor and organizer for Mac and Windows with AI tools such as NoNoise AI and Resize AI; the maker says its AI engines run locally, with optional cloud rendering and a cloud-only Restore AI in MAX; one-time purchase from $99.99',
    de: 'RAW-Fotoeditor und Fotoverwaltung für Mac und Windows mit KI-Werkzeugen wie NoNoise AI und Resize AI; laut Hersteller laufen die KI-Engines lokal, dazu optionales Cloud-Rendering und ein reines Cloud-Restore-AI in MAX; Einmalkauf ab 99,99 $',
    fr: 'Éditeur et organiseur de photos RAW pour Mac et Windows avec des outils d’IA comme NoNoise AI et Resize AI ; selon l’éditeur, les moteurs d’IA tournent en local, avec un rendu cloud en option et un Restore AI uniquement cloud dans MAX ; achat unique dès 99,99 $',
    ja: 'Mac・Windows向けのRAW写真エディター兼管理ソフトで、NoNoise AIやResize AIなどのAIツールを搭載。開発元によるとAIエンジンはローカルで動作し、任意のクラウドレンダリングと、MAX版のクラウド専用Restore AIがあります。買い切りは99.99ドルから',
    zh: '适用于 Mac 和 Windows 的 RAW 照片编辑与管理软件，带有 NoNoise AI、Resize AI 等 AI 工具；据开发商称，其 AI 引擎在本地运行，另有可选的云端渲染以及 MAX 版中仅限云端的 Restore AI；一次性购买 $99.99 起',
    es: 'Editor y organizador de fotos RAW para Mac y Windows con herramientas de IA como NoNoise AI y Resize AI; según el fabricante, sus motores de IA se ejecutan en local, con renderizado en la nube opcional y un Restore AI solo en la nube en MAX; compra única desde 99,99 $',
    pt: 'Editor e organizador de fotos RAW para Mac e Windows com ferramentas de IA como NoNoise AI e Resize AI; segundo o fabricante, os motores de IA rodam localmente, com renderização na nuvem opcional e um Restore AI só na nuvem no MAX; compra única a partir de US$ 99,99',
    ar: 'محرر ومنظّم لصور RAW لأنظمة Mac وWindows مع أدوات ذكاء اصطناعي مثل NoNoise AI وResize AI؛ يقول المطوّر إن محركات الذكاء الاصطناعي تعمل محليًا، مع عرض سحابي اختياري وأداة Restore AI سحابية فقط في إصدار MAX؛ شراء لمرة واحدة من 99.99 دولارًا',
    ko: 'Mac, Windows용 RAW 사진 편집·관리 앱으로 NoNoise AI, Resize AI 같은 AI 도구를 제공합니다. 개발사에 따르면 AI 엔진은 로컬에서 실행되며, 선택형 클라우드 렌더링과 MAX 버전의 클라우드 전용 Restore AI가 있습니다. 일회성 구매는 $99.99부터',
  },
  reviewSlug: 'on1-photo-raw-review',
  pqReview: {
    date: '2026-12-24',
    version: '2027.1',
    versionSourceUrl: 'https://www.on1.com/blog/on1-photo-raw-2027-1-free-update/',
  },
  verdict: 'Best for photographers who edit RAW files on a Mac or Windows PC and want AI noise reduction, resizing and masking inside one editor that, per the maker, runs its AI engines on the computer; limited by closed source, internet needed for installation and activation per the maker, cloud-only Restore AI and optional cloud rendering in the MAX edition, and result quality and speed that PromptQuorum could not check.',
  compare: { upscaling: true, denoise: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-17', // ON1 Photo RAW 2027.1 free update blog post, read 2026-12-24
  lastUpstreamUpdateSource: 'https://www.on1.com/blog/on1-photo-raw-2027-1-free-update/',
}
