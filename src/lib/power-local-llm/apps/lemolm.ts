// Local AI App Directory — LemoLM (layer: Apple-device on-device model playground)
// Added 2026-12-25 (intake round b22). Facts read 2026-12-25: lemocu.com (developer app index, LemoLM support page, privacy policy effective 13.05.2026; robots.txt is a 404)
// and the App Store listing id6768808566 (version history 1.8.0 on 2026-10-27; first release 2026-05-14; iOS 17.6+, macOS 14.6+ Apple silicon as "Designed for iPad"; ~8.7 MB).
// Free: Qwen3 1.7B, SmolLM2 1.7B, Apple Foundation Models (supported devices), Mock Engine. One-time Full Model Playground Unlock adds 12 GGUF models (US $3.99, DE/FR/ES 4,99 EUR, JP 600 JPY).
// Listing returns 404 in br/kr/cn/sa storefronts when checked. Privacy policy names no country, seller is an individual account -> HQ flag unset. No founder badge, no maker outreach.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lemolm',
  name: 'LemoLM',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // App Store text: supported local models process prompts and responses on the device; model downloads need internet
  platforms: ['ios', 'ipados', 'mac'], // iPhone and iPad; Apple silicon Mac via the App Store as "Designed for iPad"
  installOn: ['ios'],
  worksWith: null,
  engine: 'builtin', // downloads GGUF and Apple models inside the app
  license: 'Closed source',
  price: 'freemium', // free download; one-time Full Model Playground Unlock
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // gpt-oss-20b needs an Apple silicon Mac with at least 24 GB unified memory (App Store text)
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'lemocu.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566',
    web: 'https://lemocu.com',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the App Store listing (id6768808566) is a free download with one in-app purchase, iOS 17.6 or later, about 8.7 MB; models download inside the app; no account; PromptQuorum did not install it.',
  tagline: {
    en: 'Apple-device playground that runs downloadable models on the device and shows per-reply performance details; two free models, a one-time unlock for twelve more',
    de: 'Spielplatz für Apple-Geräte, der ladbare Modelle auf dem Gerät ausführt und Leistungsdetails je Antwort zeigt; zwei Gratis-Modelle, Einmalkauf für zwölf weitere',
    fr: "Bac à sable pour appareils Apple qui exécute des modèles téléchargeables sur l'appareil et affiche des détails de performance par réponse ; deux modèles gratuits, achat unique pour douze autres",
    ja: 'ダウンロードしたモデルを端末内で実行し、返答ごとの性能を表示するAppleデバイス向けアプリ。無料モデルは2つ、残り12モデルは買い切りで解放',
    zh: '在苹果设备上运行可下载模型并显示每次回复性能细节的应用；两个免费模型，另外十二个需一次性解锁',
    es: 'Banco de pruebas para dispositivos Apple que ejecuta modelos descargables en el dispositivo y muestra detalles de rendimiento por respuesta; dos modelos gratis y un pago único para doce más',
    pt: 'Laboratório para aparelhos Apple que executa modelos baixáveis no aparelho e mostra detalhes de desempenho por resposta; dois modelos grátis e compra única para mais doze',
    ar: 'ملعب لأجهزة Apple يشغّل نماذج قابلة للتنزيل على الجهاز ويعرض تفاصيل الأداء لكل رد؛ نموذجان مجانيان وفتح اثني عشر آخرين بدفعة واحدة',
    ko: 'Apple 기기에서 내려받은 모델을 실행하고 답변마다 성능 정보를 보여 주는 앱. 무료 모델 2개, 나머지 12개는 한 번 결제로 해제',
  },
  compare: { offline: true, modelDownloads: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'lemolm-review',
  pqReview: { date: '2026-12-25', version: '1.8.0', versionSourceUrl: 'https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566' },
  verdict: 'Best for iPhone, iPad and Mac owners who want to compare small on-device models with per-reply timing and memory readings and will pay once if they need more; limited by two free downloadable models, a listing missing in some countries, an individual seller account and speed, offline and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-27', // App Store version history: 1.8.0
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566',
}
