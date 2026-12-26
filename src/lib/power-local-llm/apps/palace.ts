// Local AI App Directory — Palace (layer: memory for coding agents)
// Added 2026-12-25. Facts read 2026-12-25 from palacememory.com (pricing, terms, privacy, imprint, security, it-evaluation)
// and github.com/AncientiCe/palace-rs (README, releases). palace-rs is MIT; Palace Server is proprietary.
// Last upstream update: release v0.20.20 on 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'palace',
  name: 'Palace',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli'],
  locality: 'local', // README: SQLite file and local embeddings; only a one-time model download and the optional self-hosted remote mode
  platforms: ['mac', 'win', 'linux'], // macOS Apple Silicon only; Linux x86_64 glibc 2.39+
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Claude Desktop'],
  engine: 'library',
  license: 'MIT (palace-rs); Palace Server proprietary',
  price: 'freemium', // engine free; Palace Server Team 149 EUR/month (palacememory.com/pricing, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // embeddings run on the CPU via ONNX Runtime
  stars: 21, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'palacememory.com',
  storeLinks: {
    web: 'https://palacememory.com',
    github: 'https://github.com/AncientiCe/palace-rs',
  },
  hqCountry: 'DE', // imprint and privacy policy: operator address in Munich
  hqCountrySource: 'https://palacememory.com/imprint',
  installEffort: 'one-command',
  installEvidence: 'palace-rs README: curl install script (macOS/Linux), PowerShell script (Windows), Homebrew, cargo install; release v0.20.20 ships tar.gz/zip binaries and an .mcpb bundle; read 2026-12-25',
  tagline: {
    en: 'Local memory for coding agents: a free MIT engine with one SQLite file, plus a paid self-hosted server for teams',
    de: 'Lokales Gedächtnis für Coding-Agenten: kostenlose MIT-Engine mit einer SQLite-Datei, dazu ein kostenpflichtiger selbst gehosteter Team-Server',
    fr: "Mémoire locale pour agents de code : moteur MIT gratuit avec un fichier SQLite, plus un serveur d'équipe auto-hébergé payant",
    ja: 'コーディングエージェント向けのローカル記憶。SQLiteファイル1つの無料MITエンジンと、有料の自社ホスティング型チームサーバー',
    zh: '面向编程智能体的本地记忆：单个 SQLite 文件的免费 MIT 引擎，另有付费的自托管团队服务器',
    es: 'Memoria local para agentes de código: motor MIT gratuito con un archivo SQLite y un servidor autoalojado de pago para equipos',
    pt: 'Memória local para agentes de código: mecanismo MIT gratuito com um arquivo SQLite e um servidor auto-hospedado pago para equipes',
    ar: 'ذاكرة محلية لوكلاء البرمجة: محرك مجاني برخصة MIT بملف SQLite واحد، وخادم مدفوع مستضاف ذاتيًا للفرق',
    ko: '코딩 에이전트용 로컬 메모리: SQLite 파일 하나를 쓰는 무료 MIT 엔진과 팀을 위한 유료 자체 호스팅 서버',
  },
  reviewSlug: 'palace-review',
  pqReview: { date: '2026-12-25', version: 'v0.20.20', versionSourceUrl: 'https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20' },
  // No compare block: agent-memory and mcp-servers-skills have no segment in compare-schema.ts.
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, vectorSearch: true, teamSharing: true, cliTool: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20',
}
