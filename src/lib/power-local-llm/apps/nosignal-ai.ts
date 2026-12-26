// Local AI App Directory — NoSignal AI: USB stick with an offline local AI chatbot (hardware + software)
// Added 2026-12-17 after founder Nile Korobkov emailed the owner. Facts from nosignalai.io (home, /faq, /about, /disclaimer, /returns), read 2026-12-17; no hands-on testing.
// Category: workstation-appliance-software (ready-made AI device), secondary general-chat-clients.
// Price US $29.99, US shipping only. No legal entity name, address or warranty period published; no public source repository found.
// hqCountry US: nosignalai.io/about says "NoSignal AI is an American company".
// Last upstream update: 2026-11-16 (build date of the current batch, stated on the site). No version number, so pqReview stays unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nosignal-ai',
  name: 'NoSignal AI',
  categories: ['workstation-appliance-software', 'general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Qwen3.5'],
  engine: 'builtin',
  license: 'Proprietary stick; Apache 2.0 open-weight models',
  price: 'paid',
  hardware: {
    ramGb: 8,
    vramGb: null,
    cpuOnly: true,
  },
  stars: null,
  addedDate: '2026-12-17',
  status: 'listed',
  uses: ['chat'],
  url: 'nosignalai.io',
  hqCountry: 'US',
  hqCountrySource: 'https://nosignalai.io/about',
  storeLinks: {
    web: 'https://nosignalai.io',
  },
  installEffort: 'installer',
  installEvidence: 'nosignalai.io/faq: the app runs from the stick with no install; start files for Mac, Windows and Linux. checked 2026-12-17',
  tagline: {
    en: 'USB stick with an offline local AI chatbot, manuals and US maps that runs on your own computer; US shipping only',
    de: 'USB-Stick mit lokalem Offline-KI-Chatbot, Handbüchern und US-Karten für den eigenen Rechner; Versand nur in den USA',
    fr: 'Clé USB avec chatbot d’IA locale hors ligne, manuels et cartes des États-Unis, sur votre ordinateur ; livraison aux États-Unis',
    es: 'Memoria USB con chatbot de IA local sin conexión, manuales y mapas de EE. UU. para tu ordenador; envío solo en EE. UU.',
    pt: 'Pendrive com chatbot de IA local offline, manuais e mapas dos EUA para o seu computador; envio só nos EUA',
    ja: 'オフラインのローカルAIチャット、資料、米国地図を収め、手持ちのパソコンで動くUSBスティック。発送は米国内のみ',
    zh: '内置离线本地 AI 聊天、手册和美国地图的 U 盘，在自己的电脑上运行；仅在美国发货',
    ar: 'فلاشة عليها روبوت دردشة محلي دون اتصال وأدلة وخرائط أمريكية تعمل على حاسوبك، والشحن داخل الولايات المتحدة فقط',
    ko: '오프라인 로컬 AI 챗봇, 매뉴얼, 미국 지도를 담아 내 컴퓨터에서 실행하는 USB 스틱, 미국 내 배송만 가능',
  },
  compare: { builtInEngine: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'nosignal-ai-review',
  verdict: 'Best for US buyers who want a ready-made local AI stick with offline manuals and maps for $29.99; limited by US-only shipping, limited company details, no warranty period found on its pages, and claims PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-17',
  lastUpstreamUpdate: '2026-11-16',
  lastUpstreamUpdateSource: 'https://nosignalai.io',
}
