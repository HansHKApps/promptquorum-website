// Local AI App Directory — Refto by ActNow: Mac app (beta) that keeps images, videos, audio, PDFs, documents and web pages in a local library and finds them by what they show and say with AI models that run on the Mac (layer: reference library / local semantic file search)
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: refto-review. 2026-12-28: maker correction (York, ActNow, relayed by the owner) applied: 0.1.0-beta.22 adds an optional Cloud AI; locality changed local -> hybrid; founder-reviewed on the owner's instruction.
// Sources read 2026-12-22 (refto.one, fetched directly): home, /app/pricing, /app/download, /app/changelog (newest entry 0.1.0-beta.21, Dec 18, 2026), /privacy ("Last updated December 18, 2026"),
//   /terms ("Last updated November 22, 2026"), /about, /app/docs (overview), /app/docs/local-ai-and-search, /app/docs/install-and-updates, /app/docs/for-agents, /app/extension; actnow.dev (maker site, six local-first Mac apps).
// Re-read 2026-12-28: /app/changelog (0.1.0-beta.22, Dec 28, 2026: Cloud AI (Beta)), /app/download (beta.22, 41.4 MB), /app/pricing (prices unchanged), /privacy and /terms (both "Last updated December 28, 2026").
// Re-read 2026-12-29: /app/changelog (newest 0.1.0-beta.23, Dec 28, 2026: plugin features, no Cloud AI change), /app/download (beta.23, 42.1 MB, Refto-0.1.0-beta.23-arm64.dmg), /app/pricing (prices unchanged), /privacy, /terms, /about, /press (no country named; seller and maker "ActionNow, LLC").
// Re-read 2027-01-01: Windows beta public since 0.1.0-beta.25 (Dec 30, 2026): Windows 10 2004+ or 11, x64/Arm64, installer not code-signed; Mac beta.25, 44.1 MB; six more interface languages; privacy and terms "Last updated December 31, 2026".
// Notes:
// - Locality 'hybrid' since 2026-12-28 (was 'local'): the maker says the models that understand the library (search by what a picture shows, OCR, speech in video) run on the Mac by default, and that files, their index and what the models make of them stay there
//   and the app has no analytics (privacy policy, home, docs). Models are downloaded once from Hugging Face or mirrors (hf-mirror.com, mirror.actnow.dev). The app goes online only for trial/licence checks with refto.one
//   (app version, Mac name/model, macOS version, hashed hardware ID), the daily update check, model downloads and fetching web pages the user saves. A free refto.one account is needed only to download the installer.
//   Since 0.1.0-beta.22 (2026-12-28) there is an OPTIONAL Cloud AI (beta): off until the user signs in to a Refto account, accepts the notice and switches it on; prepaid credits (a paid licence gets 10,000 bonus credits on first link); it sends only the chosen items, scaled down (images 512 px long side without EXIF/GPS, a few video frames,
//   short text excerpts, tag names, file name unless switched off), via refto.one to Alibaba Cloud Model Studio (mainland-China accounts: Beijing region, others: Singapore), never the originals or file paths (privacy policy 2026-12-28). Network traffic was not inspected by PromptQuorum.
// - Distribution: DMG installer from refto.one/app/download (sign-in with a free account), 0.1.0-beta.23, 42.1 MB (download page 2026-12-29), macOS 15 or later, Apple silicon only. Terms: "Refto for Mac is in beta"; the download page does not state notarization.
// - Price: 15-day free trial per Mac (no code or card), then one-time purchase, updates included, no subscription: $18.99 (2 computers) or $24.99 (3 computers), Mac or Windows in any mix, read 2027-01-01 (introductory price ended 2026-12-31, maker correction);
//   14-day refund. USD amounts are as printed ("Prices are in US dollars", terms). Sold by "ActionNow, LLC" (terms). Licence: proprietary ("licensed, not sold", terms); no public source repository.
// - HQ: UNSET. Privacy policy, terms and about page name a seller entity (ActionNow, LLC) but no country, address, governing law or authority; footer says only "Made by hehehai". Ask Hans.
// - Compare: ocr (Apple Vision, docs), apiServer (local API / MCP server, docs), privateDocs (searches the user's own library). Other segment attributes not stated = left out.
// Last upstream update: 2026-12-28 (release 0.1.0-beta.23 on the download page and changelog) -> same day, NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'refto',
  name: 'Refto',
  categories: ['photo-libraries', 'local-search'],
  interfaces: ['desktop'],
  locality: 'hybrid', // maker: the models run on the Mac by default and files/index/model output stay there, no analytics in the app; the optional Cloud AI (beta, since 0.1.0-beta.22, off until sign-in + notice + switch-on) sends scaled-down copies of chosen items to Alibaba Cloud Model Studio; network otherwise only for trial/licence checks, updates, model downloads and pages the user saves
  platforms: ['mac', 'win'], // macOS 15+ on Apple silicon; Windows 10 (2004+) or 11, 64-bit x64/Arm64, public beta since 2026-12-30
  worksWith: ['Apple Vision', 'Hugging Face', 'MCP', 'Claude Code', 'Codex', 'Cursor'], // docs: Apple Vision OCR, models from Hugging Face, built-in MCP server and refto CLI for Claude Code, ChatGPT/Codex, WorkBuddy, Cursor
  engine: 'builtin', // ships its own on-device models (embedding, optional speech-to-text and vision-language packs) plus Apple Vision; downloaded once
  license: 'Proprietary (closed source)', // terms: "Refto is licensed, not sold"; no public repository
  price: 'paid', // 15-day free trial, then one-time purchase ($18.99 for 2 computers, $24.99 for 3), updates included
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: Apple silicon, macOS 15+, 16 GB+ recommended with the Search pack; Basic pack about 1.3 GB, Search +0.7 GB, Vision +1.7 GB
  stars: null, // no public source repository
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['image', 'audio', 'docs', 'agent'],
  url: 'refto.one',
  storeLinks: {
    web: 'https://refto.one',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'refto.one/app/download (read 2027-01-01): Refto-0.1.0-beta.25-arm64.dmg, 44.1 MB (macOS 15+, Apple silicon); Windows beta 0.1.0-beta.25 installer or portable zip, x64 and Arm64, Windows 10 (2004+) or 11, installer not code-signed; download page asks for a free refto.one account. The page does not say whether the Mac build is notarized.',
  lastUpstreamUpdate: '2026-12-30', // refto.one changelog + download page 2027-01-01: 0.1.0-beta.25 released Dec 30, 2026
  lastUpstreamUpdateSource: 'https://refto.one/app/changelog',
  pqReview: { date: '2027-01-01', version: '0.1.0-beta.25', versionSourceUrl: 'https://refto.one/app/download' },
  tagline: {
    en: 'Mac and Windows app (beta) that keeps images, videos, audio, PDFs and web pages in one library and finds them by what they show and say; according to the maker, the AI models run on your computer by default, with optional Cloud AI',
    de: 'App für Mac und Windows (Beta), die Bilder, Videos, Audiodateien, PDFs und Webseiten in einer Bibliothek bündelt und nach Inhalt statt Dateiname findet; laut Hersteller laufen die KI-Modelle standardmäßig auf Ihrem Computer, optional mit Cloud AI',
    fr: 'Appli Mac et Windows (bêta) qui réunit images, vidéos, fichiers audio, PDF et pages web dans une bibliothèque et les retrouve par leur contenu ; selon l\'éditeur, les modèles d\'IA s\'exécutent par défaut sur votre ordinateur, avec Cloud AI facultative',
    ja: '画像、動画、音声、PDF、ウェブページを1つのライブラリにまとめ、内容で探せるMac・Windowsアプリ（ベータ）。メーカーによると、AIモデルは標準で手元のコンピュータ上で動作し、Cloud AIは任意です',
    zh: '把图片、视频、音频、PDF 和网页集中到一个资源库、按内容查找的 Mac 和 Windows 应用（测试版）；据开发方介绍，AI 模型默认在你的电脑上运行，另有可选的 Cloud AI',
    es: 'App para Mac y Windows (beta) que reúne imágenes, vídeos, audios, PDF y páginas web en una biblioteca y los encuentra por su contenido; según el desarrollador, los modelos de IA se ejecutan por defecto en tu equipo, con Cloud AI opcional',
    pt: 'App para Mac e Windows (beta) que reúne imagens, vídeos, áudios, PDFs e páginas da web em uma biblioteca e os encontra pelo conteúdo; segundo o desenvolvedor, os modelos de IA rodam no seu computador por padrão, com Cloud AI opcional',
    ar: 'تطبيق Mac وWindows (نسخة تجريبية) يجمع الصور ومقاطع الفيديو والملفات الصوتية وملفات PDF وصفحات الويب في مكتبة واحدة ويجدها بحسب محتواها؛ بحسب المطوّر تعمل نماذج الذكاء الاصطناعي على حاسوبك افتراضيًا، مع Cloud AI اختياري',
    ko: '이미지, 영상, 오디오, PDF, 웹 페이지를 한 라이브러리에 모아 내용으로 찾는 Mac·Windows 앱(베타)으로, 개발사에 따르면 AI 모델은 기본적으로 컴퓨터에서 실행되며 Cloud AI는 선택 사항입니다',
  },
  // Comparison attributes from the maker's docs on 2026-12-22: on-device OCR (Apple Vision), local API / built-in MCP server, searches the user's own library; other segment attributes not stated = left out, never false.
  compare: { privateDocs: true, ocr: true, apiServer: true },
  mcpSupport: true, // docs (for-agents): built-in local MCP server and refto CLI, off by default; not tested
  verdict: 'Best for Apple-silicon Mac (macOS 15 or later) and Windows 10/11 users who collect images, videos, audio and PDFs and want to find them by describing them, with, per the maker, models and index kept on the computer by default (an optional Cloud AI, off until you turn it on, sends scaled-down copies of chosen items to a cloud service); limited by beta status, closed source, a one-time paid licence after a 15-day trial, a free-account download, no Intel Mac or Linux build, a Windows beta that lacks some Mac features, an initial model download of about 1.3 GB (optional packs add more), and no hands-on testing by PromptQuorum.',
  reviewSlug: 'refto-review',
  founderReviewedDate: '2027-01-01', // maker (York, ActNow): round 1 2026-12-28, price correction 2027-01-01 (current one-time prices; introductory price ended 2026-12-31)
  founderReviewDates: ['2026-12-28', '2027-01-01'],
  lastVerifiedDate: '2027-01-01',
}
