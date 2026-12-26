// Local AI App Directory — Kaman AI Translator by Mohammad Hasan Kaman (free Windows book translator for PDF and EPUB, cloud providers or local OpenAI-compatible servers).
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: mhkaman.com/en/projects/kaman-ai-translator (+ developer article), github.com/Mohammad-Hasan-Kaman/kaman-ai-translator (README, releases, commits), mhkaman.com robots.txt (no bar on Anthropic agents).
// HQ: no flag (not clear). The developer site shows no privacy policy, terms or impressum; the home page says "Based in Germany (Remote)" but that is a personal page, not a policy.
// Last upstream update: 2026-12-15 (release v3.6.18; later commits on main are docs only) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kaman-ai-translator',
  name: 'Kaman AI Translator',
  categories: ['translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // README: Google Gemini, Anthropic Claude or any OpenAI-compatible server; Ollama and LM Studio named as local servers that keep translation on the machine
  platforms: ['win'], // README: "Windows only", 64-bit Windows 10 or 11
  worksWith: ['Ollama', 'LM Studio', 'Google Gemini', 'Anthropic Claude', 'OpenAI-compatible'],
  engine: 'external',
  license: 'GPL-3.0', // README; releases up to v3.3.0 were MIT
  price: 'free', // app free; provider fees are separate
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 88, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'mhkaman.com/en/projects/kaman-ai-translator',
  storeLinks: {
    web: 'https://mhkaman.com/en/projects/kaman-ai-translator/',
    github: 'https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: README says download the setup .exe from the latest GitHub release (about 165 MB, Python not required, not code-signed so SmartScreen may warn); release v3.6.18 published 2026-12-15',
  tagline: {
    en: 'Free Windows app that translates whole PDF and EPUB books between Persian, English, Arabic and French with cloud providers or a local Ollama or LM Studio server',
    de: 'Kostenlose Windows-App, die ganze PDF- und EPUB-Bücher zwischen Persisch, Englisch, Arabisch und Französisch übersetzt, mit Cloud-Anbietern oder lokalem Ollama- oder LM-Studio-Server',
    fr: 'Application Windows gratuite qui traduit des livres PDF et EPUB entiers entre persan, anglais, arabe et français, avec des fournisseurs cloud ou un serveur local Ollama ou LM Studio',
    es: 'App gratuita para Windows que traduce libros enteros en PDF y EPUB entre persa, inglés, árabe y francés, con proveedores en la nube o un servidor local de Ollama o LM Studio',
    pt: 'App gratuito para Windows que traduz livros inteiros em PDF e EPUB entre persa, inglês, árabe e francês, com provedores na nuvem ou um servidor local do Ollama ou do LM Studio',
    ja: 'PDFとEPUBの書籍をペルシア語・英語・アラビア語・フランス語の間で丸ごと翻訳する無料のWindowsアプリ。クラウド事業者またはローカルのOllama・LM Studioに対応',
    zh: '免费的 Windows 应用，可在波斯语、英语、阿拉伯语和法语之间翻译整本 PDF 和 EPUB 图书，支持云端服务商或本地 Ollama、LM Studio 服务器',
    ar: 'تطبيق ويندوز مجاني يترجم كتب PDF وEPUB كاملة بين الفارسية والإنجليزية والعربية والفرنسية عبر مزوّدين سحابيين أو خادم Ollama أو LM Studio محلي',
    ko: '페르시아어·영어·아랍어·프랑스어 사이에서 PDF와 EPUB 도서를 통째로 번역하는 무료 Windows 앱. 클라우드 제공업체 또는 로컬 Ollama·LM Studio 서버 지원',
  },
  reviewSlug: 'kaman-ai-translator-review',
  pqReview: { date: '2026-12-25', version: '3.6.18', versionSourceUrl: 'https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18' },
  verdict: 'Best for Windows users who translate whole books between Persian, English, Arabic and French and want the choice of cloud providers or a local server; Windows only, unsigned installer, translation quality untested here.',
  compare: { localEngine: true, documents: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18',
}
