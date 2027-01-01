// Local AI App Directory — Voik (layer: voice agent that operates apps on a Mac; Windows beta; closed source).
// Added 2027-01-01 after a maker email (Ilya Ryabov, founder, support@voik.app). No founder badge (no review approval). Not hands-on tested.
// Facts read 2027-01-01 from voik.app (home, /windows/, /press/, /privacy/, /terms/), github.com/tenlyra-ai/voik (releases) and docs.ollama.com/context-length.
// - Last upstream update: 0.2.0, published 2027-01-01 (GitHub release) -> NOT stale. First release v0.1.0 dated 2026-12-31 UTC.
// - Windows: beta 0.1.3, unsigned, installOn stays Mac only.
// - Licence: press kit "Source code: Closed". HQ: Kazakhstan (terms and privacy policy name the seller in Astana).
// - Price: $9/month with own AI after 7 free days; $29/$49/$99 plans with AI included.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voik',
  name: 'Voik',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'], // Windows is a beta
  worksWith: ['Ollama', 'Anthropic', 'OpenAI', 'Gemini', 'Grok', 'Mistral', 'OpenRouter'],
  engine: 'external',
  license: 'Proprietary (closed source)',
  price: 'paid', // 7 days free with own AI, then $9/month
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['agent'],
  url: 'voik.app',
  storeLinks: {
    web: 'https://voik.app',
    github: 'https://github.com/tenlyra-ai/voik',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'GitHub release v0.2.0 asset Voik-0.2.0-arm64.dmg, linked from voik.app/download/mac; press kit: signed and notarized. Windows VoikSetup.exe 0.1.3 is an unsigned beta. Read 2027-01-01, not downloaded.',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/tenlyra-ai/voik/releases',
  pqReview: { date: '2027-01-01', version: '0.2.0', versionSourceUrl: 'https://github.com/tenlyra-ai/voik/releases' },
  hqCountry: 'KZ', // terms and privacy policy: individual entrepreneur "INTERWOOD KAZAKHSTAN", Astana
  hqCountrySource: 'https://voik.app/terms/',
  tagline: {
    en: 'Closed-source voice agent for the Mac (Windows beta): say it and it opens apps, clicks and types, with a local model through Ollama or your own cloud key; $9 a month after 7 free days',
    de: 'Proprietärer Sprachagent für den Mac (Windows-Beta): sagen statt klicken, er öffnet Apps, klickt und tippt, mit lokalem Modell über Ollama oder eigenem Cloud-Schlüssel; nach 7 Gratistagen 9 $ im Monat',
    fr: 'Agent vocal propriétaire pour Mac (bêta Windows) : à la voix, il ouvre des applis, clique et tape, avec un modèle local via Ollama ou votre clé cloud ; 9 $ par mois après 7 jours gratuits',
    es: 'Agente de voz de código cerrado para Mac (beta para Windows): abre apps, hace clic y escribe por voz, con un modelo local en Ollama o tu clave en la nube; 9 $ al mes tras 7 días gratis',
    pt: 'Agente de voz de código fechado para Mac (beta para Windows): abre apps, clica e digita por voz, com modelo local via Ollama ou sua chave na nuvem; US$ 9 por mês após 7 dias grátis',
    ja: 'Mac向けのクローズドソース音声エージェント（Windowsはベータ版）。話すだけでアプリを開き、クリックと入力を行う。Ollamaのローカルモデルか自分のクラウドキーを利用。7日間無料、以後月9ドル',
    zh: '适用于 Mac 的闭源语音智能体（Windows 为测试版）：开口即可打开应用、点击和输入；可用 Ollama 本地模型或自己的云端密钥；免费试用 7 天后每月 9 美元',
    ar: 'وكيل صوتي مغلق المصدر لنظام Mac (ونسخة تجريبية لنظام Windows): يفتح التطبيقات وينقر ويكتب بأمر صوتي، بنموذج محلي عبر Ollama أو بمفتاحك السحابي؛ 9 دولارات شهرياً بعد 7 أيام مجانية',
    ko: 'Mac용 비공개 소스 음성 에이전트(Windows는 베타). 말하면 앱을 열고 클릭하고 입력합니다. Ollama 로컬 모델이나 본인의 클라우드 키를 사용하며 7일 무료 후 월 9달러',
  },
  compare: { localLlm: true, ollama: true, memory: true }, // home page: Ollama; plain-text memory files
  reviewSlug: 'voik-review',
  verdict: 'Best for Mac users who want to operate apps by voice with their own Ollama model or cloud key; it is early, closed source and paid after 7 days.',
  lastVerifiedDate: '2027-01-01',
}
