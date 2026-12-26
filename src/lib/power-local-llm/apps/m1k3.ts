// Local AI App Directory — M1K3 (layer: Apple-device on-device AI assistant)
// Added 2026-12-25 (intake round b22). Facts read 2026-12-25: m1k3.app (robots welcomes crawlers), its privacy page (updated 2026-11-22; policy effective 2026-10-18; Irish company, Irish DPC),
// and the App Store listing id6780230835 (version 1.6.2 on 2026-12-12; first release 2026-10-11; macOS/iOS/iPadOS 26+, Apple silicon; free, no in-app purchase).
// Source-available under FSL-1.1-ALv2 (public repo Round-Tower/M1K3). Web search is ON by default (privacy page). No founder badge, no maker outreach.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'm1k3',
  name: 'M1K3',
  categories: ['general-chat-clients'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local', // maker: inference, voice, storage on the device; web search (default on), downloads, updates and opt-in Private Cloud Compute use the network
  platforms: ['mac', 'ios', 'ipados'],
  installOn: ['mac', 'ios'],
  worksWith: null,
  engine: 'builtin', // MLX-Swift and Apple Foundation Models inside the app
  license: 'Source-available (FSL-1.1-ALv2)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Apple silicon; Gemma 4 12B meant for Macs with 16 GB or more (maker)
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'm1k3.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835',
    github: 'https://github.com/Round-Tower/M1K3',
    web: 'https://m1k3.app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the App Store listing (id6780230835) is a free download with no in-app purchase, macOS/iOS/iPadOS 26 or later on Apple silicon, about 60 MB; models download inside the app; no account; PromptQuorum did not install it.',
  hqCountry: 'IE',
  hqCountrySource: 'https://m1k3.app/privacy',
  tagline: {
    en: 'Free source-available assistant for Apple silicon Macs, iPhones and iPads that runs models on the device; web search is on by default',
    de: 'Kostenloser, einsehbarer Assistent für Apple-Silicon-Macs, iPhones und iPads, der Modelle auf dem Gerät ausführt; die Websuche ist standardmäßig an',
    fr: "Assistant gratuit au code consultable pour Mac Apple silicon, iPhone et iPad qui exécute des modèles sur l'appareil ; la recherche web est activée par défaut",
    ja: 'モデルを端末内で実行する、Apple siliconのMac・iPhone・iPad向けの無料でソース閲覧可能なアシスタント。Web検索は初期設定でオン',
    zh: '在设备上运行模型的免费、源码可查看助手，面向 Apple 芯片 Mac、iPhone 和 iPad；联网搜索默认开启',
    es: 'Asistente gratuito de código consultable para Mac con Apple silicon, iPhone y iPad que ejecuta modelos en el dispositivo; la búsqueda web viene activada por defecto',
    pt: 'Assistente gratuito com código consultável para Macs com Apple silicon, iPhones e iPads que executa modelos no aparelho; a busca na web vem ativada por padrão',
    ar: 'مساعد مجاني متاح الاطلاع على شيفرته لأجهزة Mac بمعالج Apple وiPhone وiPad يشغّل النماذج على الجهاز؛ بحث الويب مفعّل افتراضيًا',
    ko: 'Apple 실리콘 Mac, iPhone, iPad에서 모델을 기기 내에서 실행하는 무료 소스 공개형 어시스턴트. 웹 검색은 기본으로 켜짐',
  },
  compare: { builtInEngine: true, mcp: true, fileChat: true, voice: true, modelDownloads: true, visionInput: true, },
  reviewSlug: 'm1k3-review',
  pqReview: { date: '2026-12-25', version: '1.6.2', versionSourceUrl: 'https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835' },
  verdict: 'Best for owners of recent Apple devices who want a free on-device assistant with voice, document search and a local server and will check Settings first; limited by web search being on by default, a 26-or-later OS and Apple silicon requirement, unencrypted knowledge stores and speed, offline and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-12', // App Store: 1.6.2
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835',
}
