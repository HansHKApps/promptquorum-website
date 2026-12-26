// Local AI App Directory — Inferencer (layer: desktop app and private inference server for Apple devices)
// Added 2026-12-25 (intake round 24). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: inferencer.com (home and plan list, download page, updates page, privacy policy, terms, about) and the
// Mac App Store version history (2.5.9 dated Dec 15, 2.5.10 shown as 3d ago). robots.txt allows all crawlers.
// HQ: privacy policy, terms and about name only "Inferencer"; no entity, address or country -> no flag.
// Last upstream update: 2.5.9 on 2026-12-15 (day-dated, App Store shows no year) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'inferencer',
  name: 'Inferencer',
  categories: ['inference-engines', 'general-chat-clients'],
  interfaces: ['desktop', 'mobile'],
  exposesApi: true, // private server with OpenAI, Anthropic and Ollama compatible APIs per the maker's home page
  locality: 'local', // privacy policy: AI processing offline on the device by default
  platforms: ['mac', 'ios'], // Mac, iPhone, iPad, Vision Pro per download page; Windows is only a feature-limited early preview on the Microsoft Store (not listed)
  worksWith: ['Hugging Face'],
  engine: 'builtin',
  license: 'Proprietary (terms of service, no license text published)',
  price: 'freemium', // Personal free; Professional $9.99/month or $99.99/year via Apple, read 2026-12-26
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // download page: macOS 15.7 with M1-class chip or newer; no RAM figure
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'serve', 'docs'],
  url: 'inferencer.com',
  storeLinks: {
    web: 'https://inferencer.com',
    appStore: 'https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443',
  },
  installEffort: 'installer',
  installOn: ['mac', 'ios'],
  installEvidence: 'Checked 2026-12-26: inferencer.com/download links the Mac App Store and iOS App Store listings; the Mac App Store version history lists 2.5.10 and 2.5.9 (Dec 15); no terminal step',
  tagline: {
    en: 'App for running local AI models on Mac, iPhone and iPad with token-level controls and a private server; token probabilities and expert control need the paid Professional plan',
    de: 'App zum Ausführen lokaler KI-Modelle auf Mac, iPhone und iPad mit Token-Steuerung und privatem Server; Token-Wahrscheinlichkeiten und Experten-Steuerung brauchen den Bezahlplan Professional',
    fr: 'Application pour exécuter des modèles d’IA locale sur Mac, iPhone et iPad avec contrôle des jetons et serveur privé ; probabilités des jetons et contrôle des experts exigent l’offre payante Professional',
    ja: 'Mac・iPhone・iPadでローカルAIモデルを動かし、トークン単位の制御と非公開サーバーを備えたアプリ。トークン確率とエキスパート制御は有料のProfessionalプランが必要',
    zh: '在 Mac、iPhone 和 iPad 上运行本地 AI 模型的应用，提供词元级控制和私有服务器；词元概率和专家控制需要付费的 Professional 计划',
    es: 'Aplicación para ejecutar modelos de IA local en Mac, iPhone e iPad con control de tokens y servidor privado; las probabilidades de tokens y el control de expertos exigen el plan de pago Professional',
    pt: 'Aplicativo para executar modelos de IA local em Mac, iPhone e iPad com controle de tokens e servidor privado; probabilidades de tokens e controle de especialistas exigem o plano pago Professional',
    ar: 'تطبيق لتشغيل نماذج الذكاء الاصطناعي المحلي على Mac وiPhone وiPad مع تحكم على مستوى الرموز وخادم خاص؛ احتمالات الرموز والتحكم بالخبراء تتطلب خطة Professional المدفوعة',
    ko: 'Mac, iPhone, iPad에서 로컬 AI 모델을 실행하며 토큰 단위 제어와 비공개 서버를 갖춘 앱으로, 토큰 확률과 전문가 제어는 유료 Professional 플랜이 필요함',
  },
  reviewSlug: 'inferencer-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.5.10',
    versionSourceUrl: 'https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac',
  },
  verdict: 'Best for Apple silicon Mac owners who want to run local AI models with token-level controls and a private server; limited by headline token features in the paid Professional plan, no stated software license, maker entity or release dates on the site, a Windows early preview, and speed and privacy claims PromptQuorum could not check.',
  compare: { openaiApi: true, appleSilicon: true, distributed: true, builtInEngine: true, fileChat: true, offline: true, modelDownloads: true },
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-15', // Mac App Store version history, 2.5.9 dated Dec 15; 2.5.10 listed as 3d ago without calendar date
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac',
}
