// Local AI App Directory — FalkorDB (layer: self-hosted graph database for GraphRAG / agent memory)
// Added 2026-12-25 (app intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts read 2026-12-25 from falkordb.com (home, plans, privacy policy), docs.falkordb.com (getting started, Docker, persistence,
// license), the FalkorDB/FalkorDB README and release v6.4.0 (2026-12-15).
// HQ US: privacy policy names FalkorDB Inc., Dover, Delaware, United States. No compare segment exists for knowledge graphs.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'falkordb',
  name: 'FalkorDB',
  categories: ['knowledge-graphs'],
  interfaces: ['library', 'cli', 'web'],
  locality: 'local', // self-hosted database; a managed cloud is offered separately
  platforms: ['selfhosted', 'linux', 'mac'], // release module files: Linux x64/arm64, macOS arm64; Docker images
  worksWith: ['Valkey', 'Redis', 'GraphRAG-SDK'],
  engine: 'library',
  license: 'SSPL-1.0 or AGPL-3.0',
  price: 'free', // self-hosted; FalkorDB Cloud has free and paid plans billed by the vendor
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 10589, // github.com/FalkorDB/FalkorDB, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'www.falkordb.com',
  storeLinks: {
    web: 'https://www.falkordb.com',
    github: 'https://github.com/FalkorDB/FalkorDB',
  },
  installEffort: 'one-command',
  installEvidence: 'README quick start: "docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb"; read 2026-12-25',
  tagline: {
    en: 'Self-hosted graph database for GraphRAG and agent memory; the getting-started Docker command sets no password',
    de: 'Selbst gehostete Graphdatenbank für GraphRAG und Agentengedächtnis; der Befehl der Einstiegsanleitung setzt kein Passwort',
    fr: 'Base de graphes auto-hébergée pour GraphRAG et mémoire d’agents ; la commande Docker du guide de démarrage ne met pas de mot de passe',
    ja: 'GraphRAGとエージェント記憶向けのセルフホスト型グラフDB。入門ガイドのDockerコマンドはパスワード未設定',
    zh: '面向 GraphRAG 和智能体记忆的自托管图数据库；入门指南的 Docker 命令不设密码',
    es: 'Base de grafos autoalojada para GraphRAG y memoria de agentes; el comando Docker de la guía de inicio no pone contraseña',
    pt: 'Banco de grafos auto-hospedado para GraphRAG e memória de agentes; o comando Docker do guia inicial não define senha',
    ar: 'قاعدة بيانات رسومية ذاتية الاستضافة لـ GraphRAG وذاكرة الوكلاء؛ أمر Docker في دليل البدء لا يضبط كلمة مرور',
    ko: 'GraphRAG와 에이전트 기억용 셀프호스팅 그래프 DB. 시작 안내의 Docker 명령에는 비밀번호가 없음',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.falkordb.com/privacy-policy/',
  reviewSlug: 'falkordb-review',
  pqReview: { date: '2026-12-25', version: 'v6.4.0', versionSourceUrl: 'https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0' },
  verdict: 'Best for developers who want a self-hosted graph store for GraphRAG or agent memory; set a password and a data volume first, and check the SSPLv1 / AGPLv3 obligations.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/FalkorDB/FalkorDB/commits/main',
}
