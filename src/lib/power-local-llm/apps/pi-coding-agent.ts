// Local AI App Directory — Pi coding agent (Earendil), terminal coding agent / agent harness. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge. Not the same project as the `pi-desktop` tile (vastsa/PI-Desktop).
// Facts verified 2026-12-25 against: pi.dev (home, download, changelog, privacy effective 2026-12-21, terms), docs.earendil.com/pi
// (quickstart, security, models, llama-cpp, mcp), github.com/earendil-works/pi (homepage links it; README, release v1.11.0, commits).
// Last upstream update: code commits on 2026-12-25; release v1.11.0 on 2026-12-21 -> NOT stale.
// HQ: privacy policy and terms name Earendil Inc. but no country; no impressum page found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pi-coding-agent',
  name: 'Pi',
  categories: ['terminal-coding-agents', 'agent-frameworks'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // agent and sessions local; model is a hosted provider or a local server
  platforms: ['mac', 'win', 'linux'], // Android via Termux is documented; not listed as a platform build
  worksWith: ['llama.cpp', 'Ollama', 'LM Studio', 'vLLM'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // hosted providers and subscriptions bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 129604, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'pi.dev',
  storeLinks: { web: 'https://pi.dev', github: 'https://github.com/earendil-works/pi' },
  installEffort: 'one-command',
  installEvidence: 'pi.dev/download and README, checked 2026-12-25: `curl -fsSL https://pi.dev/install.sh | sh`, PowerShell install.ps1, or `npm install -g @earendil-works/pi-coding-agent`.',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/earendil-works/pi/commits/main',
  mcpSupport: true, // docs.earendil.com/pi/latest/mcp
  pqReview: { date: '2026-12-25', version: '1.11.0', versionSourceUrl: 'https://github.com/earendil-works/pi/releases/tag/v1.11.0' },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, toolCalling: true },
  tagline: {
    en: 'Free, MIT-licensed terminal coding agent you extend yourself; hosted or local models, with no built-in permission system',
    de: 'Kostenloser Terminal-Coding-Agent (MIT) zum Selbst-Erweitern; gehostete oder lokale Modelle, ohne eingebautes Berechtigungssystem',
    fr: 'Agent de code en terminal gratuit (MIT) et extensible ; modèles hébergés ou locaux, sans système d’autorisations intégré',
    es: 'Agente de código en terminal gratuito (MIT) y ampliable; modelos en la nube o locales, sin sistema de permisos integrado',
    pt: 'Agente de código no terminal gratuito (MIT) e extensível; modelos hospedados ou locais, sem sistema de permissões embutido',
    ja: '自分で拡張する無料のターミナル型コーディングエージェント（MIT）。ホスト型・ローカルのモデルに対応し、権限管理は内蔵なし',
    zh: '可自行扩展的免费终端编程智能体（MIT），支持云端或本地模型，没有内置权限系统',
    ar: 'وكيل برمجة مجاني للطرفية برخصة MIT توسّعه بنفسك؛ بنماذج مستضافة أو محلية، دون نظام أذونات مدمج',
    ko: '직접 확장하는 무료 터미널 코딩 에이전트(MIT). 호스팅·로컬 모델 지원, 내장 권한 시스템 없음',
  },
  reviewSlug: 'pi-coding-agent-review',
  verdict: 'Best for developers who want a small, reshapeable terminal agent with hosted or local models and know how to isolate it; it has no built-in permission system, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
