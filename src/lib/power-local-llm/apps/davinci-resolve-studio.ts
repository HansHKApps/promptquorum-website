// Local AI App Directory — DaVinci Resolve Studio (layer: professional video editing, colour and audio suite; AI tools = DaVinci Neural Engine; hybrid, closed source, paid)
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: davinci-resolve-studio-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24 (maker only): blackmagicdesign.com/products/davinciresolve (overview, /studio, /ai, /whatsnew, /techspecs), national Studio pages (/de /fr /es /jp /kr /br /cn),
// readme 21.2 (support/content/readme/630fd2cb..., "Updated November 04, 2026"), release-notes summary (support/partial/llm-release-notes-summary, lists 21.2.2), New Features Guide 21 PDF
// (April 2026, beta), privacy policy (/privacy), App Store listing of DaVinci Resolve for iPad (id1581363826).
// Local vs cloud (maker statements, attributed in the review): the Resolve 21 guide says IntelliSearch, Speech Generator and Slate Finder need an AI model downloaded from the Extras Download Manager,
// IntelliSearch analyses the Media Pool on the user's computer, Motion DeBlur renders new clips to the workstation; the AI page says the Neural Engine uses the latest GPU innovations for AI.
// The maker's pages do NOT say that every AI tool is offline-capable; since 21.1 it supports integration with external AI assistants (Claude, Claude Code, ChatGPT Codex), with no statement where those process data
// -> hybrid. Which individual tools are Studio-only is not marked per tool (Studio page: Neural Engine powers "many of the features found exclusively in DaVinci Resolve Studio").
// Price (maker pages, 2026-12-24): US $295; DE 305 EUR incl. VAT (non-binding recommendation); FR and ES 255 EUR (VAT not stated); JP 51,980 JPY incl. tax; KR 492,800 KRW; BR page shows US$295; CN page shows no price. Free version = separate download.
// Licence: proprietary (closed source); Studio needs a licence dongle, Blackmagic Cloud licence or activation code (release-notes summary).
// iPad: separate app, free with Studio in-app purchase (App Store listing); the review covers the desktop software only.
// HQ: privacy policy names Blackmagic Design Pty Ltd, 180 Bank Street, South Melbourne, Victoria, Australia (and the Australian OAIC) -> AU.
// Last upstream update: 21.2.2 = 2026-12-14 per press reports (the maker's summary page lists 21.2.2 without a date; the maker's readme 21.2 is dated 2026-11-04) -> NOT stale (3-month rule).
// No compare block: video-editing / editing-upscaling have no comparison segment in compare-schema.ts. Platform roundups (step 4b): N/A, desktop video suite, not a chat/LLM app (iPad app is a separate product).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'davinci-resolve-studio',
  name: 'DaVinci Resolve Studio',
  categories: ['video-editing', 'editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the maker's guide several AI tools use models downloaded to the computer; connected external AI assistants (21.1+) are separate and their processing location is not stated
  platforms: ['mac', 'win', 'linux'], // readme 21.2: Apple silicon Macs (macOS 15+), Windows 10 and Windows 11 for Arm, Rocky Linux 8.6; the iPad app is a separate product
  worksWith: ['Claude', 'Claude Code', 'ChatGPT Codex'], // AI assistant integration since 21.1 (release summary)
  engine: 'builtin', // DaVinci Neural Engine (maker's own models, downloaded via the Extras Download Manager)
  license: 'Proprietary (closed source)', // no source repository for the desktop software found on the maker's pages
  price: 'paid', // Studio $295 on the US page (national pages show local prices); the free DaVinci Resolve is a separate download
  hardware: { ramGb: 16, vramGb: 16, cpuOnly: null, variesByModel: false }, // readme 21.2.2: advanced AI tools need at least 16 GB memory (Mac) / 16 GB VRAM (Windows, Linux)
  stars: null, // closed source, no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image', 'audio'],
  url: 'blackmagicdesign.com/products/davinciresolve/studio',
  storeLinks: {
    web: 'https://www.blackmagicdesign.com/products/davinciresolve/studio',
    appStore: 'https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826', // separate iPad app (Studio as in-app purchase)
  },
  hqCountry: 'AU',
  hqCountrySource: 'https://www.blackmagicdesign.com/privacy', // privacy policy: Blackmagic Design Pty Ltd, 180 Bank Street, South Melbourne, Victoria, Australia
  tagline: {
    en: 'Paid version of Blackmagic Design\'s video editing, colour and audio suite with the DaVinci Neural Engine AI tools (IntelliSearch, Super Scale, Magic Mask and more); per the maker several tools use AI models downloaded to your computer',
    de: 'Kostenpflichtige Version der Videoschnitt-, Farb- und Audio-Suite von Blackmagic Design mit den KI-Werkzeugen der DaVinci Neural Engine (IntelliSearch, Super Scale, Magic Mask u. a.); laut Hersteller nutzen mehrere Werkzeuge auf Ihren Computer geladene KI-Modelle',
    fr: 'Version payante de la suite de montage vidéo, d’étalonnage et d’audio de Blackmagic Design avec les outils d’IA du DaVinci Neural Engine (IntelliSearch, Super Scale, Magic Mask, etc.) ; selon le fabricant, plusieurs outils utilisent des modèles d’IA téléchargés sur votre ordinateur',
    ja: 'Blackmagic Designの動画編集・カラー・オーディオ統合ソフトの有料版。DaVinci Neural EngineのAIツール（IntelliSearch、Super Scale、Magic Maskなど）を搭載し、メーカーによると複数のツールがコンピューターにダウンロードしたAIモデルを使います',
    zh: 'Blackmagic Design 视频剪辑、调色和音频套件的付费版本，带有 DaVinci Neural Engine AI 工具（IntelliSearch、Super Scale、Magic Mask 等）；据厂商称，多项工具使用下载到电脑上的 AI 模型',
    es: 'Versión de pago de la suite de edición de vídeo, color y audio de Blackmagic Design con las herramientas de IA del DaVinci Neural Engine (IntelliSearch, Super Scale, Magic Mask y más); según el fabricante, varias herramientas usan modelos de IA descargados en tu equipo',
    pt: 'Versão paga da suíte de edição de vídeo, cor e áudio da Blackmagic Design com as ferramentas de IA do DaVinci Neural Engine (IntelliSearch, Super Scale, Magic Mask e mais); segundo o fabricante, várias ferramentas usam modelos de IA baixados no seu computador',
    ar: 'النسخة المدفوعة من حزمة Blackmagic Design لمونتاج الفيديو والألوان والصوت مع أدوات DaVinci Neural Engine (IntelliSearch وSuper Scale وMagic Mask وغيرها)؛ وبحسب الشركة تستخدم عدة أدوات نماذج ذكاء اصطناعي منزّلة على حاسوبك',
    ko: 'Blackmagic Design 영상 편집, 색보정, 오디오 제품군의 유료 버전으로 DaVinci Neural Engine AI 도구(IntelliSearch, Super Scale, Magic Mask 등)를 포함하며, 제조사에 따르면 여러 도구가 컴퓨터에 내려받은 AI 모델을 사용합니다',
  },
  reviewSlug: 'davinci-resolve-studio-review',
  pqReview: {
    date: '2026-12-24',
    version: '21.2.2',
    versionSourceUrl: 'https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary',
  },
  verdict: 'Best for editors, colourists and photographers who want the maker\'s DaVinci Neural Engine AI tools inside a full professional suite and accept a paid, closed-source licence; limited by maker pages that do not say where every AI tool runs or whether all work offline, connected AI assistants whose processing location is not stated, and behaviour that PromptQuorum has not tested.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { timeline: true, upscaling: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-14', // DaVinci Resolve Studio 21.2.2: the maker's readme says "Updated December 14, 2026", read 2026-12-26
  lastUpstreamUpdateSource: 'https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964',
}
