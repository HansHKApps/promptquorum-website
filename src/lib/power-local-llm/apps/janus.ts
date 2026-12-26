// Local AI App Directory — Janus (local model runner and router, Windows + Linux)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (nothing installed or run): adeptuscamini.com (janus.html, privacy, terms, about, robots.txt)
// and github.com/Vibra-Ingenn/Janus (README, CHANGELOG, releases). MIT.
// Note: README says Janus checks GitHub once a day for updates by default (switchable off).
// HQ: about page names Los Angeles, California, US (terms: US law); privacy policy names no country.
// Last upstream update: GitHub release v0.4.0, 2026-12-08 -> not stale.
// No compare segment names Janus, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'janus',
  name: 'Janus',
  categories: ['routers-gateways', 'runtimes-managers'],
  interfaces: ['desktop', 'web'],
  exposesApi: true,
  locality: 'hybrid', // runs models on the PC (llama.cpp); optional cloud routing with the user's own key
  platforms: ['win', 'linux'],
  worksWith: ['LM Studio', 'Ollama', 'Open WebUI', 'Cursor', 'Cline'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 138, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'adeptuscamini.com/janus.html',
  storeLinks: {
    web: 'https://adeptuscamini.com/janus.html',
    github: 'https://github.com/Vibra-Ingenn/Janus',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: janus.html offers Setup_Janus.exe (36 MB per page; server headers 37,951,342 bytes, Last-Modified 2026-11-25); GitHub release v0.4.0 lists Janus-windows.zip and Janus-linux.tar.gz; the page says Linux needs a build from source; nothing downloaded or run',
  hqCountry: 'US',
  hqCountrySource: 'https://adeptuscamini.com/about.html',
  tagline: {
    en: 'Free local model runner and router for Windows and Linux with a local OpenAI-style endpoint, a model browser and optional cloud routing with your own key',
    de: 'Kostenloser lokaler Modell-Runner und Router für Windows und Linux mit lokalem OpenAI-kompatiblem Endpunkt, Modellsuche und optionalem Cloud-Routing mit eigenem Schlüssel',
    fr: 'Gestionnaire et routeur de modèles locaux gratuit pour Windows et Linux, avec point d’accès local compatible OpenAI, navigateur de modèles et routage cloud optionnel avec votre clé',
    ja: 'WindowsとLinux向けの無料ローカルモデルランナー兼ルーター。ローカルのOpenAI互換エンドポイント、モデル検索、自分のキーによる任意のクラウド転送を備える',
    zh: '适用于 Windows 和 Linux 的免费本地模型运行器与路由器：本地 OpenAI 兼容端点、模型浏览器，可选用自己的密钥路由到云端',
    es: 'Gestor y enrutador gratuito de modelos locales para Windows y Linux con endpoint local compatible con OpenAI, buscador de modelos y enrutado opcional a la nube con tu propia clave',
    pt: 'Gerenciador e roteador gratuito de modelos locais para Windows e Linux, com endpoint local compatível com OpenAI, navegador de modelos e roteamento opcional para a nuvem com sua chave',
    ar: 'مشغّل وموجّه مجاني للنماذج المحلية على ويندوز ولينكس مع نقطة اتصال محلية متوافقة مع OpenAI ومتصفح للنماذج وتوجيه اختياري إلى السحابة بمفتاحك الخاص',
    ko: 'Windows와 Linux용 무료 로컬 모델 러너 겸 라우터. 로컬 OpenAI 호환 엔드포인트, 모델 탐색, 본인 키로 쓰는 선택형 클라우드 라우팅 제공',
  },
  compare: { openaiApi: true, desktopApp: true, modelLibrary: true, localModels: true, },
  reviewSlug: 'janus-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.4.0',
    versionSourceUrl: 'https://github.com/Vibra-Ingenn/Janus/releases/tag/v0.4.0',
  },
  verdict: 'Best for Windows users who want one local endpoint over their own models with optional cloud routing; check the daily GitHub update check and the Linux packaging before relying on it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-08', // GitHub release v0.4.0
  lastUpstreamUpdateSource: 'https://github.com/Vibra-Ingenn/Janus/releases',
}
