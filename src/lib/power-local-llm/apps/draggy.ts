// Local AI App Directory — Draggy (layer: desktop)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against draggy.org (home, pricing, privacy policy updated 2026-11-08), docs.draggy.org (installation, permissions, privacy, providers, security),
// github.com/Lucki74/draggy (README, LICENSE Apache-2.0) and GitHub release b-20 = version 3.0.20 (2026-12-20); b-19 = 3.0.19 (2026-12-07).
// Privacy policy names no country (Vercel hosting only) and there is no impressum: HQ not stated, no flag. Stars read from the repo page 2026-12-25 (17).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'draggy',
  name: 'Draggy',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // embedded llama.cpp runs models on the computer; optional cloud providers receive the conversation
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'MCP', 'Zed'],
  engine: 'both', // embedded llama.cpp, or Ollama / LM Studio / OpenAI-compatible endpoints / cloud providers
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: minimum 8 GB RAM and 5 GB disk, 16 GB recommended; first model about 1 to 57 GB
  stars: 17, // GitHub repo page, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'code', 'agent'],
  url: 'draggy.org',
  storeLinks: {
    github: 'https://github.com/Lucki74/draggy',
    web: 'https://draggy.org',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: release b-20 (3.0.20, 2026-12-20) lists a Windows setup .exe, a macOS Apple-silicon .zip and Linux .deb, .rpm and AppImage files; docs say the builds are not signed with a developer certificate (Windows SmartScreen warning, macOS ad hoc signature, not notarized)',
  tagline: {
    en: 'Free desktop app for local chat and a coding agent with undoable diffs; installers are unsigned and the command sandbox needs WSL or KVM',
    de: 'Kostenlose Desktop-App für lokalen Chat und einen Coding-Agenten mit rückgängig machbaren Diffs; Installer unsigniert, Sandbox braucht WSL oder KVM',
    fr: 'Appli de bureau gratuite pour la discussion locale et un agent de programmation avec diffs annulables ; installeurs non signés, bac à sable avec WSL ou KVM',
    ja: 'ローカルチャットと、元に戻せる差分を持つコーディングエージェントの無料デスクトップアプリ。インストーラーは署名なしで、サンドボックスにWSLまたはKVMが必要',
    zh: '免费桌面应用，提供本地聊天和带可撤销差异的编程智能体；安装包未签名，沙盒需要 WSL 或 KVM',
    es: 'App de escritorio gratuita para chat local y un agente de programación con diffs reversibles; instaladores sin firmar, sandbox con WSL o KVM',
    pt: 'App de desktop gratuito para chat local e um agente de programação com diffs reversíveis; instaladores sem assinatura, sandbox com WSL ou KVM',
    ar: 'تطبيق سطح مكتب مجاني للدردشة المحلية ووكيل برمجة بفروق قابلة للتراجع؛ المثبّتات غير موقّعة وصندوق الرمل يحتاج WSL أو KVM',
    ko: '로컬 채팅과 되돌릴 수 있는 diff를 쓰는 코딩 에이전트용 무료 데스크톱 앱. 설치 파일은 서명이 없고 샌드박스에 WSL 또는 KVM 필요',
  },
  reviewSlug: 'draggy-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.0.20',
    versionSourceUrl: 'https://github.com/Lucki74/draggy/releases/tag/b-20',
  },
  // Comparison attributes (desktop-chat segment) from the README and docs read 2026-12-25; a missing key = not stated, never false.
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, mcp: true, voice: true },
  verdict: 'Best for people who want a free local chat and coding agent with undoable diffs and are fine with an unsigned installer; limited by the WSL or KVM requirement of the command sandbox, a single independent developer, update checks that cannot be switched off and a YOLO mode without sandbox.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20', // GitHub release b-20 (3.0.20), read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/Lucki74/draggy/releases/tag/b-20',
}
