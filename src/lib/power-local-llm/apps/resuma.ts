// Local AI App Directory — Resuma (nikolchaa/resuma), desktop resume builder with optional local AI.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, PRIVACY.md, TERMS.md, release v1.1.4, release workflow, interface strings, resuma.download.
// HQ Serbia: website footer "Built with ♥ in Serbia" (the maintainer's GitHub profile also says Serbia).
// Last upstream update: release v1.1.4 (2026-12-29) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'resuma',
  name: 'Resuma',
  categories: ['writing-email'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local llama.cpp by default; cloud providers optional
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['llama.cpp', 'Ollama', 'LM Studio', 'Hugging Face', 'OpenAI', 'Anthropic Claude', 'Google Gemini', 'DeepSeek', 'MCP'],
  engine: 'both',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: 7,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'resuma.download',
  storeLinks: {
    web: 'https://resuma.download/',
    github: 'https://github.com/nikolchaa/resuma',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.1.4 assets: x64-setup.exe, arm64-setup.exe, aarch64.dmg, x64.dmg, AppImage, .deb, .rpm; checked 2027-01-02 (not run)',
  mcpSupport: true,
  hqCountry: 'RS',
  hqCountrySource: 'https://resuma.download/',
  tagline: {
    en: 'Free desktop resume builder with optional local AI and encrypted resume files on Windows, macOS and Linux',
    de: 'Kostenloser Lebenslauf-Editor für Windows, macOS und Linux mit optionaler lokaler KI und verschlüsselten Dateien',
    fr: 'Créateur de CV gratuit pour Windows, macOS et Linux, avec IA locale facultative et fichiers chiffrés',
    es: 'Creador de currículos gratuito para Windows, macOS y Linux, con IA local opcional y archivos cifrados',
    pt: 'Criador de currículos grátis para Windows, macOS e Linux, com IA local opcional e arquivos criptografados',
    ja: 'Windows・macOS・Linux向けの無料履歴書作成アプリ。ローカルAIは任意で、ファイルは暗号化して保存',
    zh: '适用于 Windows、macOS 和 Linux 的免费简历制作应用，本地 AI 可选，简历文件加密保存',
    ar: 'تطبيق مكتبي مجاني لإنشاء السيرة الذاتية على Windows وmacOS وLinux بذكاء اصطناعي محلي اختياري وملفات مشفّرة',
    ko: 'Windows·macOS·Linux용 무료 이력서 작성 앱으로, 로컬 AI는 선택 사항이며 파일은 암호화해 저장',
  },
  reviewSlug: 'resuma-review',
  pqReview: {
    date: '2027-01-02',
    version: '1.1.4',
    versionSourceUrl: 'https://github.com/nikolchaa/resuma/releases/tag/v1.1.4',
  },
  compare: { resumeBuilder: true, ollama: true, customEndpoint: true, mcp: true, documentEditor: false },
  verdict: 'Best for job seekers who want a desktop resume builder with a bundled local model or no AI at all; we found no cover-letter writer or PDF/Word resume import, and PromptQuorum has not tested it.',
  menuLanguages: { codes: ['en', 'sr', 'es', 'ru', 'fr', 'de', 'pt'], sourceUrl: 'https://github.com/nikolchaa/resuma', readDate: '2027-01-02' },
  smallestLlm: { basis: 'smallest-named', model: 'Qwen3 0.6B', paramSize: '0.6B', downloadSize: '805 MB', memoryNeed: '8 GB RAM', externalServers: ['Ollama', 'LM Studio', 'OpenAI-compatible servers'], sourceUrl: 'https://resuma.download/', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/nikolchaa/resuma/releases/tag/v1.1.4',
}
