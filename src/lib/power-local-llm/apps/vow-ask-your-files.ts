// Local AI App Directory — Vow Ask Your Files: closed-source Windows document search with cited passages (XTO Pty Ltd, Sydney)
// Added 2026-12-21 after the maker (Danny, Vow Apps) emailed. Facts read 2026-12-21 from vowapps.com: product, download, privacy, terms, about.
// Version 1.0.0, released 2026-11-07. Free tier: one folder, 20 questions a day; Unlimited US$9.95 once, 2 PCs (adds email search, OCR, export,
// written answers through a user-installed Ollama). Bundled bge-small-en-v1.5 + MiniLM re-ranker on CPU. Privacy policy: may contact license.xto.au
// with an anonymous PC identifier. Not installed, not run, no network capture. The offered free key was not used. No founder badge.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vow-ask-your-files',
  name: 'Vow Ask Your Files',
  categories: ['document-pdf-chat', 'local-search'],
  interfaces: ['desktop'],
  locality: 'local', // vendor: documents never leave the PC, works offline; privacy policy: licence/allowance check may contact license.xto.au
  platforms: ['win'], // Windows 10 1809+ / 11, 64-bit
  worksWith: ['Ollama'], // optional written answers (Unlimited)
  engine: 'both', // bundled search models; written answers via external Ollama
  license: 'Proprietary (closed source)', // vowapps.com/terms; no public repository linked
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // search models run on the CPU
  stars: null,
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['docs'],
  url: 'vowapps.com/ask-your-files',
  storeLinks: { web: 'https://vowapps.com/ask-your-files' },
  installEffort: 'installer',
  installEvidence: 'vowapps.com/download/ask-your-files: VowAskYourFiles-1.0.0-Setup.exe (117 MB) and portable .zip (147 MB); checked 2026-12-21',
  tagline: {
    en: "Closed-source Windows app that searches a folder of documents on your PC and quotes the passage and file behind each answer; free tier, one-time Unlimited",
    de: "Closed-Source-App für Windows, die einen Dokumentenordner auf dem PC durchsucht und zu jeder Antwort Textstelle und Datei zitiert; Gratisstufe, Unlimited als Einmalkauf",
    fr: "Application Windows propriétaire qui cherche dans un dossier de documents sur le PC et cite le passage et le fichier de chaque réponse ; offre gratuite, Unlimited en achat unique",
    es: "App de Windows de código cerrado que busca en una carpeta de documentos en tu PC y cita el fragmento y archivo de cada respuesta; plan gratis y Unlimited de pago único",
    pt: "App para Windows de código fechado que pesquisa uma pasta de documentos no PC e cita o trecho e o arquivo de cada resposta; plano grátis e Unlimited de pagamento único",
    ja: "PC内の文書フォルダーを検索し、回答ごとに該当箇所とファイル名を引用するクローズドソースのWindowsアプリ。無料枠あり、Unlimitedは買い切り",
    zh: "闭源 Windows 应用，搜索电脑上的文档文件夹，并为每个回答引用原文段落和文件；有免费版，Unlimited 一次性购买",
    ar: "تطبيق Windows مغلق المصدر يبحث في مجلد مستندات على حاسوبك ويقتبس المقطع والملف خلف كل إجابة؛ خطة مجانية وUnlimited بدفعة واحدة",
    ko: "PC의 문서 폴더를 검색해 답변마다 원문 구절과 파일을 인용하는 비공개 소스 Windows 앱. 무료 버전 제공, Unlimited는 1회 구매",
  },
  hqCountry: 'AU',
  hqCountrySource: 'https://vowapps.com/privacy', // XTO Pty Ltd, 457 Elizabeth Street, Sydney NSW
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true }, // vendor product page, 2026-12-21
  reviewSlug: 'vow-ask-your-files-review',
  pqReview: { date: '2026-12-21', version: '1.0.0', versionSourceUrl: 'https://vowapps.com/ask-your-files' },
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-11-07', // product page: version 1.0.0 released 7 November 2026
  lastUpstreamUpdateSource: 'https://vowapps.com/ask-your-files',
}
