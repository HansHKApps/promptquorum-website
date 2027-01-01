// Local AI App Directory — Rembg by Daniel Gatis (layer: local background removal; CLI, Python library, HTTP server, Docker)
// Added 2026-12-25 (app intake; GitHub project without its own website, allowed by the owner). No maker outreach; no founder badge. No hands-on test.
// Sources (read 2026-12-25): github.com/danielgatis/rembg (README, pyproject.toml, releases v2.0.80 and v2.0.98, commits),
// huggingface.co/briaai/RMBG-2.0 (licence metadata + gate text), pypi.org/project/rembg. Code is MIT; the default model
// (bria-rmbg) needs a paid BRIA agreement for commercial use; optional cloud back ends (withoutbg, atlascloud) upload images.
// Last upstream update: 2026-12-31 (commits on main; latest release v2.0.100, 2026-12-30), read 2027-01-01 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rembg',
  name: 'Rembg',
  categories: ['editing-upscaling'],
  interfaces: ['cli', 'library', 'web'],
  locality: 'local', // local ONNX models by default; cloud back ends only when chosen explicitly
  platforms: ['win', 'mac', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT', // tool code; model weights have their own licences
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 26384,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'build', 'serve'],
  url: 'github.com/danielgatis/rembg',
  storeLinks: {
    github: 'https://github.com/danielgatis/rembg',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub releases carry Windows command-line installers (rembg-cli-cpu-installer.exe, ARM64 and GPU variants); macOS and Linux use pip or Docker; checked 2026-12-25 (files not downloaded)',
  installOn: ['win'],
  tagline: {
    en: 'Free MIT-licensed background remover you run from the terminal, Python or a local server; the default model is non-commercial',
    de: 'Kostenloser Hintergrundentferner (MIT) für Terminal, Python oder lokalen Server; das Standardmodell ist nicht für Kommerz frei',
    fr: 'Détoureur gratuit sous licence MIT, en terminal, Python ou serveur local ; le modèle par défaut n’est pas libre pour le commerce',
    es: 'Quitafondos gratuito con licencia MIT para terminal, Python o servidor local; el modelo por defecto no es de libre uso comercial',
    pt: 'Removedor de fundo gratuito (MIT) para terminal, Python ou servidor local; o modelo padrão não é livre para uso comercial',
    ja: 'ターミナル・Python・ローカルサーバーで使える無料のMITライセンス背景除去ツール。標準モデルは非商用',
    zh: '免费的 MIT 许可抠图工具，可在终端、Python 或本地服务器使用；默认模型不可直接商用',
    ar: 'أداة مجانية بترخيص MIT لإزالة الخلفية من الطرفية أو Python أو خادم محلي؛ النموذج الافتراضي غير مجاني للتجارة',
    ko: '터미널·Python·로컬 서버에서 쓰는 무료 MIT 배경 제거 도구. 기본 모델은 비상업용',
  },
  reviewSlug: 'rembg-review',
  pqReview: { date: '2027-01-01', version: '2.0.100', versionSourceUrl: 'https://github.com/danielgatis/rembg/releases/tag/v2.0.100' },
  compare: { backgroundRemoval: true, batch: true },
  verdict: 'Best for developers and heavy users who script background removal on their own machine; the default model needs a paid BRIA agreement for commercial use, so check the model licence before selling the results.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/danielgatis/rembg/commits/main',
}
