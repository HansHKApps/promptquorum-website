// Local AI App Directory — Pretype (layer: system-wide AI autocomplete for macOS, writing assistant)
// Added 2026-12-25. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: pretype.app, GitHub nikiomori/Pretype (README, LICENSE MIT, docs/privacy.md, docs/models.md, releases, commits, issues).
// Latest release v2.11.0 (2026-11-12, asset Pretype.app.zip); newest substantive commit 2026-11-30 ("Add optional English translation after dictation (#9)") -> NOT stale.
// locality 'local': by default completions come from a local MLX model (or Apple Intelligence); optional API providers / ChatGPT sign-in are off by default.
// No impressum or privacy-policy page with an operator address (pretype.app/imprint and /privacy serve the home page), so no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pretype',
  name: 'Pretype',
  categories: ['writing-email'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'], // Apple Silicon, macOS 26 or later
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Google Gemini', 'Homebrew'],
  engine: 'both', // bundled MLX runtime with downloaded models (or Apple Intelligence); optional local server or hosted API
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // "8 GB of memory is sufficient" (README); Apple Silicon
  stars: 62, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'pretype.app',
  storeLinks: {
    github: 'https://github.com/nikiomori/Pretype',
    web: 'https://pretype.app',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v2.11.0 (2026-11-12) asset Pretype.app.zip, unzip into Applications; README also documents `brew install nikiomori/tap/pretype`; checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free, open-source Mac autocomplete that suggests text at the cursor in other apps with a local model; keeps a typing journal that is on by default',
    de: 'Kostenlose, quelloffene Mac-Autovervollständigung, die mit lokalem Modell Text an der Schreibmarke vorschlägt; ein Tipp-Protokoll ist ab Werk aktiv',
    fr: 'Saisie prédictive Mac gratuite et open source qui propose du texte au curseur avec un modèle local ; un journal de frappe est activé par défaut',
    ja: 'ローカルモデルでカーソル位置に文章の候補を出す、無料のオープンソースMac入力補完。入力記録は初期状態でオン',
    zh: '免费开源的 Mac 输入补全工具，用本地模型在光标处给出文字建议；打字记录默认开启',
    es: 'Autocompletado gratuito y de código abierto para Mac que sugiere texto en el cursor con un modelo local; guarda un diario de escritura activado por defecto',
    pt: 'Autocompletar gratuito e de código aberto para Mac que sugere texto no cursor com um modelo local; mantém um diário de digitação ligado por padrão',
    ar: 'أداة إكمال كتابة مجانية مفتوحة المصدر لنظام Mac تقترح النص عند المؤشر بنموذج محلي، وسجل الكتابة مفعّل افتراضيًا',
    ko: '로컬 모델로 커서 위치에 글을 제안하는 무료 오픈소스 Mac 자동완성 앱. 타이핑 기록은 기본으로 켜져 있습니다',
  },
  reviewSlug: 'pretype-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.11.0',
    versionSourceUrl: 'https://github.com/nikiomori/Pretype/releases/latest',
  },
  // No compare block: Pretype's category (writing-email) has only hand-listed comparison segments in compare-schema.ts.
  verdict: 'Best for Apple Silicon Mac users on macOS 26 who want free, open-source suggestions in every text field from a local model and will check the typing journal setting; limited by broad Accessibility access, a journal that is on by default, weak or no suggestions in some languages and speed and accuracy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-30', // newest substantive commit; latest release v2.11.0 published 2026-11-12
  lastUpstreamUpdateSource: 'https://github.com/nikiomori/Pretype/commits/main',
}
