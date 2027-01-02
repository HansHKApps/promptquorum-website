// Local AI App Directory — CoWork OS (layer: desktop AI agent)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against coworkosapp.com (home, privacy-policy, terms; robots.txt allows ClaudeBot) and
// github.com/CoWork-OS/CoWork-OS (README, docs, releases, commits). No imprint; privacy policy and terms name no country -> hqCountry left unset.
// Last upstream update: 2027-01-01 (commits on main); latest release v0.5.70 (2026-12-31, adds Linux .deb/.rpm) -> NOT stale.
// Builds are not Apple-notarized and not Windows code-signed (docs/macos-installation.md, docs/windows-installation.md).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cowork-os',
  name: 'CoWork OS',
  categories: ['autonomous-agents', 'computer-browser-agents', 'personal-assistants'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid', // local models via Ollama/MLX/LM Studio are optional; setup also offers cloud routes
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Google', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 596,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs', 'code'],
  url: 'coworkosapp.com',
  storeLinks: {
    web: 'https://coworkosapp.com/',
    github: 'https://github.com/CoWork-OS/CoWork-OS',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Release v0.5.70 assets: CoWork-OS-0.5.70-arm64.dmg, CoWork-OS-Setup-0.5.70.exe, cowork-os_0.5.70_amd64.deb, cowork-os-0.5.70.x86_64.rpm; checked 2027-01-01',
  tagline: {
    en: 'Free MIT desktop AI agent with approval profiles that can run on Ollama; installers are not notarized or code signed',
    de: 'Kostenloser MIT-Desktop-Agent mit Freigabeprofilen, läuft auch mit Ollama; Installer weder notarisiert noch signiert',
    fr: 'Agent de bureau MIT gratuit avec profils d’autorisation, compatible Ollama ; installeurs ni notarisés ni signés',
    es: 'Agente de escritorio MIT gratuito con perfiles de permisos, funciona con Ollama; instaladores sin notarizar ni firmar',
    pt: 'Agente de desktop MIT grátis com perfis de permissão, funciona com Ollama; instaladores sem notarização nem assinatura',
    ja: '承認プロファイルを備えOllamaでも動く無料のMITデスクトップエージェント。インストーラーは公証・署名なし',
    zh: '免费的 MIT 桌面智能体，带审批配置，可用 Ollama 运行；安装包未公证、未签名',
    ar: 'وكيل مكتبي مجاني برخصة MIT بملفات صلاحيات ويعمل مع Ollama؛ المثبّتات غير موثّقة ولا موقّعة',
    ko: '승인 프로필을 갖추고 Ollama로도 쓰는 무료 MIT 데스크톱 에이전트. 설치 파일은 공증·서명이 없음',
  },
  reviewSlug: 'cowork-os-review',
  pqReview: {
    date: '2027-01-01',
    version: '0.5.70',
    versionSourceUrl: 'https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70',
  },
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true, toolUse: true },
  verdict: 'Best for users who want a free desktop agent with visible steps, approval profiles and local-model support; limited by installers that are not Apple-notarized or Windows code-signed, by no published Intel Mac desktop build, and by no built-in command sandbox on Windows and Linux.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/CoWork-OS/CoWork-OS/commits/main',
}
