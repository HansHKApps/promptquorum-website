// Local AI App Directory — dux (layer: DuckDB desktop app with a local model that answers plain-language questions about data files; Mac + Windows).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: dux-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/duckdb/dux (README incl. Privacy and security, LICENSE, GitHub API, releases v0.4.1 and v0.4.0, commits), duckdb.org/foundation.
// The repository description is "Prototype builds of the DUX desktop app and their update feeds"; the README calls the app a preview and has no separate website.
// Notes:
// - Licence: MIT, "Copyright 2018-2026 Stichting DuckDB Foundation" (LICENSE). Model files (Qwen3.5 GGUF) are separate downloads with their own licences.
// - Locality 'local': README "Everything the app does with your data happens on your own computer. No cloud inference. No telemetry." The network is used for the one-off model download
//   (Hugging Face), a daily update check (GitHub, can be switched off), DuckDB extensions and remote files a query names.
// - HQ: NL. duckdb.org footer "© 2026 DuckDB Foundation, Amsterdam NL" (also on /foundation); LICENSE names Stichting DuckDB Foundation. No privacy policy or imprint page exists on duckdb.org (404).
// - Hardware: README: from 16 GB memory a model is offered; Apple silicon runs the model on the GPU (Qwen3.5 9B, 5.7 GB), Windows on the CPU (Qwen3.5 4B, 2.7 GB); below 16 GB no model is offered.
// Last upstream update: 2026-12-16 (newest commit 2026-12-16T14:00Z; latest release v0.4.1 2026-12-16) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dux',
  name: 'dux',
  categories: ['chat-with-data'],
  interfaces: ['desktop', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['DuckDB', 'Qwen3.5', 'GGUF', 'Parquet', 'CSV', 'Excel'],
  engine: 'builtin', // the app ships its own model helper process; only the model file is downloaded separately
  license: 'MIT', // LICENSE, read 2026-12-22
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: true, variesByModel: true }, // README: a model is offered from 16 GB memory; Windows runs it on the CPU
  stars: 179, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['build'],
  url: 'github.com/duckdb/dux',
  hqCountry: 'NL',
  hqCountrySource: 'https://duckdb.org/foundation/',
  storeLinks: {
    github: 'https://github.com/duckdb/dux',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'github.com/duckdb/dux/releases v0.4.1 (read 2026-12-22): assets dux.dmg and dux-0.4.1.dmg (macOS), dux-windows-x64.msi and dux-windows-arm64.msi (Windows). The README describes opening the disk image and dragging dux to Applications; the Windows installer needs no administrator.',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/duckdb/dux/releases/tag/v0.4.1',
  pqReview: { date: '2026-12-22', version: '0.4.1', versionSourceUrl: 'https://github.com/duckdb/dux/releases/tag/v0.4.1' },
  tagline: {
    en: 'Free MIT DuckDB desktop app for Mac and Windows in which a local AI model answers plain-language questions about your CSV, Parquet or Excel files; no telemetry or account, according to the project',
    de: 'Kostenlose MIT-DuckDB-Desktop-App für Mac und Windows, in der ein lokales KI-Modell Fragen zu Ihren CSV-, Parquet- oder Excel-Dateien beantwortet; laut Projekt ohne Telemetrie und Konto',
    fr: 'Appli de bureau DuckDB gratuite sous licence MIT pour Mac et Windows où un modèle d’IA local répond à des questions sur vos fichiers CSV, Parquet ou Excel ; sans télémétrie ni compte selon le projet',
    ja: 'MacとWindows向けの無料MITのDuckDBデスクトップアプリ。CSV、Parquet、Excelファイルへの質問にローカルAIモデルが答えます。プロジェクトによるとテレメトリもアカウントもありません',
    zh: '面向 Mac 和 Windows 的免费 MIT 许可 DuckDB 桌面应用，由本地 AI 模型回答关于 CSV、Parquet 或 Excel 文件的问题；据项目介绍无遥测、无账号',
    es: 'App de escritorio DuckDB gratuita con licencia MIT para Mac y Windows en la que un modelo de IA local responde preguntas sobre tus archivos CSV, Parquet o Excel; sin telemetría ni cuenta según el proyecto',
    pt: 'App de desktop DuckDB gratuito com licença MIT para Mac e Windows em que um modelo de IA local responde perguntas sobre seus arquivos CSV, Parquet ou Excel; sem telemetria nem conta segundo o projeto',
    ar: 'تطبيق DuckDB مجاني برخصة MIT لسطح مكتب Mac وWindows يجيب فيه نموذج ذكاء اصطناعي محلي عن أسئلة حول ملفات CSV وParquet وExcel؛ دون قياس عن بُعد أو حساب بحسب المشروع',
    ko: 'Mac과 Windows용 무료 MIT DuckDB 데스크톱 앱으로, 로컬 AI 모델이 CSV, Parquet, Excel 파일에 대한 질문에 답합니다. 프로젝트에 따르면 텔레메트리와 계정이 없습니다',
  },
  reviewSlug: 'dux-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { naturalQuery: true, localLlm: true, dataFiles: true, charts: true },
  lastVerifiedDate: '2026-12-22',
}
