// Local AI App Directory — tierlm (layer: from-scratch C++ local LLM engine with browser chat page and OpenAI-compatible API; Windows zip, Linux from source)
// Added 2026-12-25. No maker outreach; no founder badge. No hands-on test.
// Facts read 2026-12-25: tierlm.com (robots.txt allows all), github.com/EHTi-Chad/tierlm (README, LICENSE MIT, docs/GETTING_STARTED.md, docs/FAQ.md, release v0.9.12 dated 2026-12-18; 138 commits since 2026-09-25).
// Notes:
// - Not code-signed (FAQ): Windows SmartScreen / Smart App Control may warn or block; checksum file on the Releases page.
// - Getting-started guide: "early-stage project"; at least 32 GB RAM advised for models bigger than the GPU; Windows 10/11 64-bit.
// - No macOS build found in the docs; Linux is a source build. No privacy policy found.
// - HQ unset: sources name the developer (Chad Jameson, EHTi) but no address or country.
// - The README says the code was written by an AI model under the developer's direction; left out of the review text on purpose.
// Last upstream update: 2026-12-18 (release v0.9.12) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tierlm',
  name: 'tierlm',
  categories: ['inference-engines'],
  interfaces: ['cli', 'web'],
  exposesApi: true, // README / docs: OpenAI-compatible API with an Allow other devices switch and optional API key
  locality: 'local',
  platforms: ['win', 'linux'],
  worksWith: ['GGUF', 'Hugging Face', 'CUDA', 'Vulkan', 'ROCm'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 32, vramGb: null, cpuOnly: true, variesByModel: true }, // GETTING_STARTED: at least 32 GB RAM advised for models bigger than the GPU; runs on CPU without a GPU
  stars: 7, // GitHub repository page, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat'],
  url: 'tierlm.com',
  storeLinks: {
    web: 'https://tierlm.com',
    github: 'https://github.com/EHTi-Chad/tierlm',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.9.12 has Windows zips (CUDA, ROCm beta, Vulkan-only lite) that are unzipped and run, per docs/GETTING_STARTED.md; the build is not code-signed (docs/FAQ.md). Linux is built from source.',
  compare: { openaiApi: true, nvidiaGpu: true, amdGpu: true, cpuInference: true },
  tagline: {
    en: 'From-scratch C++ local LLM engine for Windows (Linux from source) that splits GGUF models across GPU, RAM and SSD, with a browser chat page and an OpenAI-compatible API; MIT, early-stage, not code-signed',
    de: 'In C++ von Grund auf geschriebene lokale LLM-Engine für Windows (Linux aus dem Quellcode), die GGUF-Modelle auf GPU, RAM und SSD verteilt, mit Browser-Chatseite und OpenAI-kompatibler API; MIT, Frühstadium, nicht signiert',
    fr: 'Moteur de LLM local écrit de zéro en C++ pour Windows (Linux depuis les sources) qui répartit les modèles GGUF entre GPU, RAM et SSD, avec une page de discussion et une API compatible OpenAI ; MIT, phase précoce, non signé',
    ja: 'GGUFモデルをGPU、RAM、SSDに分けて動かす、C++でゼロから書かれたWindows向け（Linuxはソースから）ローカルLLMエンジン。ブラウザのチャットページとOpenAI互換API付き。MIT、初期段階、コード署名なし',
    zh: '用 C++ 从零编写的 Windows 本地 LLM 引擎（Linux 需从源码构建），把 GGUF 模型分配到显卡、内存和固态硬盘，带浏览器聊天页面和兼容 OpenAI 的 API；MIT，早期阶段，未签名',
    es: 'Motor de LLM local escrito desde cero en C++ para Windows (Linux desde el código fuente) que reparte modelos GGUF entre GPU, RAM y SSD, con página de chat en el navegador y API compatible con OpenAI; MIT, fase temprana, sin firmar',
    pt: 'Motor de LLM local escrito do zero em C++ para Windows (Linux a partir do código-fonte) que distribui modelos GGUF entre GPU, RAM e SSD, com página de chat no navegador e API compatível com a OpenAI; MIT, fase inicial, sem assinatura',
    ar: 'محرك نماذج لغوية محلي مكتوب من الصفر بلغة C++ لنظام Windows (وLinux من الشيفرة المصدرية) يوزّع نماذج GGUF بين بطاقة الرسوم والذاكرة العشوائية ومحرك SSD، مع صفحة محادثة في المتصفح وواجهة API متوافقة مع OpenAI؛ MIT، مرحلة مبكرة، غير موقّع',
    ko: 'GGUF 모델을 GPU, RAM, SSD에 나눠 두는, C++로 처음부터 작성된 Windows용(Linux는 소스에서) 로컬 LLM 엔진. 브라우저 채팅 페이지와 OpenAI 호환 API 제공. MIT, 초기 단계, 코드 서명 없음',
  },
  reviewSlug: 'tierlm-review',
  pqReview: { date: '2026-12-25', version: '0.9.12', versionSourceUrl: 'https://github.com/EHTi-Chad/tierlm/releases/tag/v0.9.12' },
  verdict: 'Best for Windows users with a lot of RAM who want a local GGUF engine that can spill models beyond GPU memory into RAM and SSD, as the maker describes; weigh the early-stage status, the missing code signing, partial model support, no listed macOS build, agent commands that can read files and use the network, and untested speed claims.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/EHTi-Chad/tierlm/releases/tag/v0.9.12',
}
