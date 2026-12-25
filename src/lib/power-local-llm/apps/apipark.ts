// Local AI App Directory — APIPark (APIParkLab; layer: AI/API gateway and developer portal)
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not installed or tested.
// Verified 2026-12-25: apipark.com, docs.apipark.com/docs/deploy, github.com/APIParkLab/APIPark (README, releases, issues 462/463/465),
// download.apipark.com/install/quick-start.sh (read, not run).
// Last upstream: 2026-10-27 (release v1.9.8-beta and commits) -> not stale on 2026-12-25; crosses 90 days on 2027-01-25.
// HQ: no privacy policy or imprint found -> unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'apipark',
  name: 'APIPark',
  categories: ['routers-gateways'],
  interfaces: ['web'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: false },
  stars: 1826,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'apipark.com',
  storeLinks: { web: 'https://apipark.com/en/', github: 'https://github.com/APIParkLab/APIPark' },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README: `curl -sSO .../quick-start.sh; bash quick-start.sh`, installs Docker containers; checked 2026-12-25',
  tagline: {
    en: 'Apache-2.0 AI and API gateway with developer portal; its quick-start script sets fixed database passwords, so change them first',
    de: 'KI- und API-Gateway unter Apache-2.0 mit Entwicklerportal; das Schnellstart-Skript setzt feste Datenbankpasswörter, vorher ändern',
    fr: 'Passerelle IA et API Apache-2.0 avec portail développeur ; son script rapide fixe des mots de passe de bases, à changer d’abord',
    es: 'Pasarela de IA y API Apache-2.0 con portal para desarrolladores; su script rápido fija contraseñas de base de datos: cámbialas',
    pt: 'Gateway de IA e API sob Apache-2.0 com portal de desenvolvedores; o script rápido define senhas fixas de banco: troque antes',
    ja: '開発者ポータル付きのApache-2.0 AI・APIゲートウェイ。クイックスタートはDBの固定パスワードを設定するため先に変更を',
    zh: '带开发者门户的 Apache-2.0 AI 与 API 网关；快速安装脚本使用固定的数据库密码，请先修改',
    ar: 'بوابة ذكاء اصطناعي وواجهات برخصة Apache-2.0 مع بوابة مطورين، وسكربتها السريع يضبط كلمات مرور ثابتة فغيّرها أولاً',
    ko: '개발자 포털을 갖춘 Apache-2.0 AI·API 게이트웨이. 빠른 설치 스크립트의 고정 DB 비밀번호를 먼저 바꾸세요',
  },
  reviewSlug: 'apipark-review',
  pqReview: { date: '2026-12-25', version: '1.9.8-beta', versionSourceUrl: 'https://github.com/APIParkLab/APIPark/releases/tag/v1.9.8-beta' },
  compare: { localModels: true },
  verdict: 'Best for teams that need an internal portal for AI and REST APIs; change the quick-start script passwords, ports and privileges before use. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-27',
  lastUpstreamUpdateSource: 'https://github.com/APIParkLab/APIPark/releases/tag/v1.9.8-beta',
}
