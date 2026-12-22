// Local AI App Directory — Kiln (layer: AI workbench for evals, synthetic data and fine-tuning; free desktop app + MIT Python library).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: kiln-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: kiln.app (home, /pricing, /solutions/privacy-and-local, /about), docs.kiln.app (privacy, models and AI providers, fine-tuning guide),
// github.com/Kiln-AI/Kiln (README, LICENSE.txt, app/LICENSE.txt, app/EULA.md, GitHub API, release v1.3.1, commits). kiln.tech 301-redirects to kiln.app; the GitHub homepage field says kiln.app.
// Notes:
// - Licence: GitHub shows NOASSERTION because LICENSE.txt is a split notice: Python libraries (libs/core, libs/server) are MIT; the desktop app (/app) is "free to download and use under the Kiln AI Desktop EULA"
//   (app/EULA.md, source-available / fair-code per the README); trademarks reserved. Tile license string states both.
// - Locality 'hybrid': datasets are local JSON files and the app can work fully offline against Ollama / vLLM / llama.cpp (privacy page); cloud providers via the user's own keys are optional,
//   guided fine-tuning dispatches to Google Vertex, Fireworks.ai or Together AI (fine-tuning guide), and Kiln Pro features (AI Assistant, Eval Builder) run on the maker's servers (pricing page).
// - HQ: CA. app/EULA.md section on governing law: "governed by the laws of Canada"; licensor Chesterfield Laboratories Incorporated.
// Last upstream update: 2026-12-21 (newest commit on main; latest release v1.3.1 on 2026-12-03) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kiln',
  name: 'Kiln',
  categories: ['evaluation-benchmarking', 'fine-tuning-lora', 'datasets-synthetic-data'],
  interfaces: ['desktop', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'llama.cpp', 'LM Studio', 'OpenAI', 'Anthropic', 'Gemini', 'OpenRouter', 'Fireworks.ai', 'Together AI', 'Google Vertex AI', 'MCP', 'Git'],
  engine: 'external', // Kiln does not bundle a model; it calls the providers the user connects (Ollama and other local servers, or cloud APIs)
  license: 'MIT (Python library); Kiln AI Desktop EULA (desktop app, free to use, source-available)', // LICENSE.txt + app/EULA.md, read 2026-12-22; GitHub reports NOASSERTION
  price: 'freemium', // desktop app + library free; pricing page: Individual free, Team by request, Enterprise custom, no prices shown; Kiln Pro features run on maker servers
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // the app needs no GPU; local models depend on the Ollama or other server the user runs
  stars: 5353, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'kiln.app',
  hqCountry: 'CA',
  hqCountrySource: 'https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md',
  storeLinks: {
    web: 'https://kiln.app',
    github: 'https://github.com/Kiln-AI/Kiln',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'github.com/Kiln-AI/Kiln/releases v1.3.1 (read 2026-12-22): assets Kiln.MacOS.AppleSilicon.M-Processor.dmg and Kiln.MacOS.Intel.dmg; Windows and Linux (x64, ARM) builds ship as .zip files whose contents were not inspected. kiln.app/download offers the app for macOS, Windows and Linux; the README says one-click install.',
  mcpSupport: true, // README: "Kiln has a built-in MCP server" for Claude Code, Codex, OpenCode
  // Comparison attributes read 2026-12-22 from the README and docs.kiln.app (evals with LLM/code judges, prompt generators, Ollama and OpenAI-compatible local servers). Missing key = not stated, never false.
  compare: { evaluations: true, promptManagement: true, localLlm: true },
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/Kiln-AI/Kiln/commits/main',
  pqReview: { date: '2026-12-22', version: '1.3.1', versionSourceUrl: 'https://github.com/Kiln-AI/Kiln/releases/tag/v1.3.1' },
  tagline: {
    en: 'Free desktop app and MIT Python library for AI evals, synthetic data and fine-tuning; runs offline with Ollama, while guided tuning and Kiln Pro use cloud services',
    de: 'Kostenlose Desktop-App und MIT-Python-Bibliothek für KI-Evals, synthetische Daten und Fine-Tuning; läuft mit Ollama offline, geführtes Tuning und Kiln Pro nutzen Cloud-Dienste',
    fr: 'Appli de bureau gratuite et bibliothèque Python MIT pour évals d’IA, données synthétiques et fine-tuning ; fonctionne hors ligne avec Ollama, le tuning guidé et Kiln Pro passent par le cloud',
    ja: 'AIの評価・合成データ・ファインチューニング向けの無料デスクトップアプリとMITのPythonライブラリ。Ollamaならオフライン動作、ガイド付きチューニングとKiln Proはクラウドを利用します',
    zh: '免费桌面应用与 MIT 许可的 Python 库，用于 AI 评估、合成数据和微调；配合 Ollama 可离线运行，引导式微调和 Kiln Pro 使用云服务',
    es: 'App de escritorio gratuita y biblioteca Python MIT para evals de IA, datos sintéticos y fine-tuning; funciona sin conexión con Ollama, mientras que el ajuste guiado y Kiln Pro usan la nube',
    pt: 'App de desktop gratuito e biblioteca Python MIT para evals de IA, dados sintéticos e fine-tuning; funciona offline com Ollama, enquanto o ajuste guiado e o Kiln Pro usam a nuvem',
    ar: 'تطبيق سطح مكتب مجاني ومكتبة Python برخصة MIT لتقييمات الذكاء الاصطناعي والبيانات الاصطناعية والضبط الدقيق؛ يعمل دون اتصال مع Ollama، بينما يستخدم الضبط الموجَّه وKiln Pro خدمات سحابية',
    ko: 'AI 평가, 합성 데이터, 파인튜닝용 무료 데스크톱 앱과 MIT Python 라이브러리. Ollama로 오프라인 사용이 가능하며, 안내형 튜닝과 Kiln Pro는 클라우드 서비스를 씁니다',
  },
  reviewSlug: 'kiln-review',
  lastVerifiedDate: '2026-12-22',
}
