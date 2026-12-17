// Local AI App Directory — LLM Radar (layer: hardware / memory monitoring, macOS menu bar)
// Added 2026-12-17. Facts from llm-radar-eta.vercel.app (features, pricing, changelog, privacy, terms), read 2026-12-17, plus the maker's email; no hands-on testing.
// Only Ollama unload is maker-stated (email 2026-12-17); the site speaks of unloading in general and says it tells you where a runtime has no unload call.
// Publisher in the terms: dataweal. No public source repository found. Version 1.0.14, dated 2026-12-16.
// hqCountry CA: terms name the laws of Ontario, Canada.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llm-radar',
  name: 'LLM Radar',
  categories: ['gpu-monitoring'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'MLX', 'llama.cpp'],
  engine: 'external',
  license: 'Proprietary',
  price: 'freemium',
  hardware: null, // Apple silicon, macOS 14+; no memory floor published
  stars: null, // closed source
  addedDate: '2026-12-17',
  status: 'listed',
  uses: ['serve'],
  url: 'llm-radar-eta.vercel.app',
  hqCountry: 'CA',
  hqCountrySource: 'https://llm-radar-eta.vercel.app/#terms',
  storeLinks: { web: 'https://llm-radar-eta.vercel.app' },
  installEffort: 'installer',
  installEvidence: 'llm-radar-eta.vercel.app "Download for Mac" serves a .dmg ("Notarized Mac build"), checked 2026-12-17',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://llm-radar-eta.vercel.app/#changelog',
  pqReview: { date: '2026-12-17', version: '1.0.14', versionSourceUrl: 'https://llm-radar-eta.vercel.app/#changelog' },
  tagline: {
    en: 'Mac menu bar monitor showing which local AI apps hold a model in memory, how much it takes and which model files sit unused',
    de: 'Menüleisten-Monitor für den Mac: welche lokalen KI-Apps ein Modell im Speicher halten, wie viel es belegt und was ungenutzt ist',
    fr: 'Moniteur Mac en barre de menus : quelles apps d’IA locale gardent un modèle en mémoire, sa taille et les fichiers inutilisés',
    ja: 'どのローカルAIアプリがモデルをメモリに保持しているか、使用量と未使用ファイルを示すMacのメニューバーモニター',
    zh: 'Mac菜单栏监控工具：查看哪些本地AI应用占用内存保留模型、占用多少，以及哪些模型文件未被使用',
    es: 'Monitor de barra de menús para Mac: qué apps de IA local tienen un modelo en memoria, cuánto ocupa y qué archivos no se usan',
    pt: 'Monitor na barra de menus do Mac: quais apps de IA local mantêm um modelo na memória, quanto ocupa e o que está sem uso',
    ar: 'مراقب في شريط قوائم Mac يعرض تطبيقات الذكاء الاصطناعي المحلي التي تبقي نموذجًا في الذاكرة وحجمه والملفات غير المستخدمة',
    ko: '어떤 로컬 AI 앱이 모델을 메모리에 올려 두었는지, 사용량과 쓰지 않는 파일을 보여주는 Mac 메뉴 막대 모니터',
  },
  reviewSlug: 'llm-radar-review',
  lastVerifiedDate: '2026-12-17',
}
