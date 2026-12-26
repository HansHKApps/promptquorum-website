// Local AI App Directory — Whisperian (DUPLEX d.o.o.): Android voice dictation app with cloud providers and downloadable local models.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: whisperian-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: whisperian.app (+ /privacy, /terms, both last updated 2026-02-09), Google Play listing app.whisperian.client (en, US).
// HQ: developer DUPLEX d.o.o., terms governed by the laws of the Republic of Croatia -> HR.
// No version number published. Last upstream update: 2026-12-16 (Google Play "Updated on") -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whisperian',
  name: 'Whisperian',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'hybrid', // built-in free cloud service and user API keys, or downloaded local voice-to-text models
  platforms: ['android'],
  worksWith: ['Groq', 'OpenAI', 'Deepgram', 'Parakeet'],
  engine: 'both', // downloadable local models or cloud providers
  license: 'Proprietary (closed source)', // terms reserve all rights; no public repository found
  price: 'free', // "all features for free" during early access, end date not stated
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'whisperian.app',
  storeLinks: { web: 'https://whisperian.app', googlePlay: 'https://play.google.com/store/apps/details?id=app.whisperian.client' },
  installEffort: 'installer',
  installEvidence: 'Google Play listing app.whisperian.client, linked from whisperian.app; checked 2026-12-25',
  hqCountry: 'HR',
  hqCountrySource: 'https://whisperian.app/terms/',
  tagline: {
    en: 'Android voice keyboard and floating dictation button with a built-in cloud service, your own API keys or downloaded local models; free in early access',
    de: 'Android-Sprachtastatur und schwebende Diktiertaste mit eingebautem Cloud-Dienst, eigenen API-Schlüsseln oder geladenen lokalen Modellen; im Early Access gratis',
    fr: 'Clavier vocal et bouton de dictée flottant pour Android, avec service cloud intégré, vos clés API ou des modèles locaux téléchargés ; gratuit en accès anticipé',
    ja: '内蔵クラウドサービス、自分のAPIキー、ダウンロードしたローカルモデルに対応するAndroid向け音声キーボードとフローティング音声入力。早期アクセス中は無料',
    zh: 'Android 语音键盘和悬浮听写按钮，可用内置云服务、自带 API 密钥或下载的本地模型；抢先体验期间免费',
    es: 'Teclado de voz y botón flotante de dictado para Android, con servicio en la nube integrado, tus claves API o modelos locales descargados; gratis en acceso anticipado',
    pt: 'Teclado de voz e botão flutuante de ditado para Android, com serviço em nuvem embutido, suas chaves de API ou modelos locais baixados; grátis no acesso antecipado',
    ar: 'لوحة مفاتيح صوتية وزر إملاء عائم لنظام Android، مع خدمة سحابية مدمجة أو مفاتيح API خاصة بك أو نماذج محلية منزّلة؛ مجاني خلال الوصول المبكر',
    ko: '내장 클라우드 서비스, 본인 API 키, 내려받은 로컬 모델을 쓰는 Android 음성 키보드 겸 플로팅 받아쓰기 버튼. 얼리 액세스 기간 무료',
  },
  reviewSlug: 'whisperian-review',
  compare: {  },
  verdict: 'Best for Android users who want configurable dictation profiles and can switch to a local model; limited by cloud transcription in the built-in service, closed source, an undated end of free early access and accuracy PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=app.whisperian.client',
}
