// Local AI App Directory — LeLau (layer: iPhone offline AI assistant with knowledge packs)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: lelau.org (home, press kit, support, terms of use effective 2026-08-30, privacy policy effective 2026-10-07; robots.txt allows all),
// the App Store listing id6782919899 (free, iOS 16.4+, 502.6 MB, "Data Not Collected") and the iTunes lookup API (version 1.0.4, currentVersionReleaseDate 2026-10-12).
// HQ: the press kit names The Hague, Netherlands, but the privacy policy has no address or country and there is no imprint -> no flag (rule: privacy policy or imprint only).
// Last upstream update: App Store version 1.0.4 on 2026-10-12 -> 75 days before the entry date, NOT stale yet (the 90-day line falls on 2027-01-10).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lelau',
  name: 'LeLau',
  categories: ['general-chat-clients', 'document-pdf-chat'],
  interfaces: ['mobile'],
  locality: 'local', // answers are written on the iPhone by a model you download; optional Tor web look-up, optional LeLau Link to your own computer
  platforms: ['ios'],
  stars: null,
  worksWith: ['LM Studio', 'Ollama', 'Hugging Face', 'Gemma'],
  engine: 'both', // own on-device runtime plus optional LM Studio or Ollama on your own computer (LeLau Link, preview)
  license: 'Proprietary (closed source; no source repository found)',
  price: 'free', // free, no ads, no in-app purchases (store listing and website, 2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // recommended Gemma 4 E2B suits iPhones with 8 GB of memory; smaller models run on older iPhones (maker FAQ)
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'lelau.org',
  storeLinks: {
    web: 'https://lelau.org',
    appStore: 'https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6782919899, version 1.0.4, free, iOS 16.4+, 502.6 MB) installs with no terminal step; the answer model is a separate in-app download.',
  tagline: {
    en: 'Free offline AI app for iPhone that answers from knowledge packs on the phone; you download the answer model separately',
    de: 'Kostenlose Offline-KI-App für das iPhone, die aus Wissenspaketen auf dem Telefon antwortet; das Antwortmodell laden Sie separat herunter',
    es: 'App de IA sin conexión y gratuita para iPhone que responde desde paquetes de conocimiento del teléfono; el modelo de respuestas se descarga aparte',
    fr: 'App d’IA hors ligne gratuite pour iPhone qui répond à partir de paquets de connaissances sur le téléphone ; le modèle de réponse se télécharge séparément',
    ja: 'iPhone上の知識パックから答える無料のオフラインAIアプリ。回答用モデルは別にダウンロードする',
    pt: 'App de IA offline e gratuito para iPhone que responde a partir de pacotes de conhecimento no celular; o modelo de respostas é baixado à parte',
    ar: 'تطبيق ذكاء اصطناعي مجاني دون إنترنت لـ iPhone يجيب من حزم معرفة على الهاتف؛ ويُنزَّل نموذج الإجابة بشكل منفصل',
    zh: '免费的 iPhone 离线 AI 应用，依据手机上的知识包作答；回答模型需另行下载',
    ko: 'iPhone 안의 지식 팩으로 답하는 무료 오프라인 AI 앱. 답변 모델은 따로 내려받음',
  },
  reviewSlug: 'lelau-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0.4',
    versionSourceUrl: 'https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899',
  },
  verdict: 'Best for iPhone owners who want a free offline assistant that answers from packs on the phone and can use a model they download; limited by a 0.5 to 2.8 GB model download, small-model answers the maker itself says can be wrong, a closed-source app and answer quality PromptQuorum could not check.',
  compare: { offline: true, modelDownloads: true, voice: true, localLlm: true },
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-10-12', // App Store version 1.0.4, currentVersionReleaseDate 2026-10-12, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6782919899',
}
