// Local AI App Directory — AppFlowy (layer: notes / knowledge workspace; desktop, mobile and self-hosted server).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: appflowy-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/AppFlowy-IO/AppFlowy (README, LICENSE, GitHub API, Releases 0.15.0-0.15.3),
// github.com/AppFlowy-IO/AppFlowy-Cloud (LICENSE, SELF_HOST_LICENSE_AGREEMENT.md), appflowy.com (home, pricing, download, about), App Store lookup.
// Notes:
// - Client repo is AGPL-3.0. The self-hosted server repo AppFlowy-Cloud is AGPL-3.0 too, but a separate commercial
//   "self-hosted commercial software" licence agreement (APPFLOWY PTE. LTD., per-server, 1 year) exists for the paid self-hosted edition.
// - AI: appflowy.com says AI processing can use self-hosted LLMs and embedding models on the self-hosted edition; the pricing page lists
//   "Local AI" for AI search on the free plan; release 0.15.0 notes mention Ollama models. No docs page on local models could be read ->
//   locality 'hybrid', localLlm in `compare` left unset.
// - HQ: the privacy policy and terms pages return no readable text (client-rendered); App Store seller is APPFLOWY PTE. LTD and the site's
//   structured data names Singapore, but no policy source was read -> hqCountry left UNSET, ask the owner.
// 2027-01-01: Local AI via Ollama confirmed (appflowy.com/blog/appflowy_local_ai_ollama; flowy-ai controller.rs).
// Last upstream update: 2026-12-23 (release 0.16.0; last commit on main 2026-10-28) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'appflowy',
  name: 'AppFlowy',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'selfhosted'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'freemium', // Personal $0; Pro $12/member/month billed annually ($16 monthly); self-hosted edition on a separate licence (appflowy.com/pricing, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false },
  stars: 80762, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'appflowy.com',
  storeLinks: {
    web: 'https://appflowy.com',
    github: 'https://github.com/AppFlowy-IO/AppFlowy',
    appStore: 'https://apps.apple.com/app/id6457261352',
    googlePlay: 'https://play.google.com/store/apps/details?id=io.appflowy.appflowy',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases 0.15.3 (2026-12-11) had macOS .dmg, Windows installer, Linux AppImage/.deb/.rpm and an Android .apk; iOS App Store and Google Play listings exist (appflowy.com/download). Checked 2026-12-22.',
  compare: { noteApp: 'AppFlowy (own workspace)' },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0',
  pqReview: { date: '2027-01-01', version: '0.16.0', versionSourceUrl: 'https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0' },
  tagline: {
    en: 'Open-source workspace for docs, databases and projects, built with Flutter and Rust; local workspaces or cloud sync, with AI features that include Ollama models',
    de: 'Quelloffener Arbeitsbereich für Dokumente, Datenbanken und Projekte, gebaut mit Flutter und Rust; lokale Arbeitsbereiche oder Cloud-Sync, KI-Funktionen auch mit Ollama-Modellen',
    fr: 'Espace de travail open source pour documents, bases de données et projets, conçu avec Flutter et Rust ; espaces locaux ou synchronisation cloud, fonctions d’IA compatibles avec les modèles Ollama',
    ja: 'ドキュメント・データベース・プロジェクトのためのオープンソースのワークスペース（Flutter と Rust 製）。ローカルのワークスペースまたはクラウド同期で、AI 機能は Ollama モデルにも対応',
    zh: '面向文档、数据库和项目的开源工作区，基于 Flutter 和 Rust 构建；支持本地工作区或云同步，AI 功能包含 Ollama 模型',
    es: 'Espacio de trabajo de código abierto para documentos, bases de datos y proyectos, creado con Flutter y Rust; espacios locales o sincronización en la nube, con funciones de IA que incluyen modelos de Ollama',
    pt: 'Espaço de trabalho de código aberto para documentos, bancos de dados e projetos, feito com Flutter e Rust; espaços locais ou sincronização na nuvem, com recursos de IA que incluem modelos do Ollama',
    ar: 'مساحة عمل مفتوحة المصدر للمستندات وقواعد البيانات والمشاريع، مبنية بـ Flutter وRust؛ مساحات محلية أو مزامنة سحابية، وميزات ذكاء اصطناعي تشمل نماذج Ollama',
    ko: 'Flutter와 Rust로 만든 문서, 데이터베이스, 프로젝트용 오픈소스 워크스페이스. 로컬 워크스페이스 또는 클라우드 동기화를 쓰며 AI 기능에 Ollama 모델이 포함됩니다',
  },
  reviewSlug: 'appflowy-review',
  lastVerifiedDate: '2026-12-22',
}
