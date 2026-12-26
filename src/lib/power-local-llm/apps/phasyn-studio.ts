// Local AI App Directory — Phasyn Studio by DennySORA (layer: local AI video and image studio for Linux with an NVIDIA GPU).
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from phasyn.dev (robots.txt allows all; /en/, /en/about/, sitemap) and the phasyn/phasyn-studio README,
// release v1.2.0 and commit list. Apache-2.0 software; models not included (MiniMax-H3: not usable/showable in EU, UK, South Korea, US per README; Qwen-Image 2.1 non-commercial).
// HQ flag: not set. The About page calls it "a personal, non-commercial project by DennySORA" and gives no company, address or country; no privacy policy or imprint page exists on the site.
// Last upstream update: release v1.2.0, 2026-12-24 (GitHub) -> NOT stale.
// Category compare: only videoGeneration is set (2026-12-26); the other attributes are not stated in the sources.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'phasyn-studio',
  name: 'Phasyn Studio',
  categories: ['video-generation', 'image-generation'],
  interfaces: ['web'],
  locality: 'local', // README/site: generation runs on your own GPU, no credits or subscription; the author also describes renting a remote GPU and splitting jobs across machines
  platforms: ['linux'], // site: Mac and Windows not supported
  worksWith: null,
  engine: 'builtin', // ships its own H3 and Qwen-Image runtimes; model weights are separate downloads
  license: 'Apache-2.0 (software); model weights under separate licenses',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // NVIDIA GPU with CUDA 13.0 driver (R580+); about 200 GB video weights, 31 GB image, 8 GB vision; tested on RTX 3060, RTX 5080, DGX Spark
  stars: 114,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'build'],
  url: 'phasyn.dev',
  storeLinks: {
    web: 'https://phasyn.dev/en/',
    github: 'https://github.com/phasyn/phasyn-studio',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: README install is git clone, then `./install.sh --dry-run` and `./install.sh` (needs uv and Git, Linux, NVIDIA driver for CUDA 13.0); the README and website list no binary installer; nothing downloaded or run',
  tagline: {
    en: 'Free open-source Linux studio that, per the maker, renders animated shots with sound on your own NVIDIA GPU; needs about 200 GB of model files with their own licenses',
    de: 'Kostenloses quelloffenes Linux-Studio, das laut Entwickler animierte Einstellungen mit Ton auf Ihrer NVIDIA-GPU rendert; braucht rund 200 GB Modelldateien mit eigenen Lizenzen',
    fr: "Studio Linux open source gratuit qui, selon le créateur, rend des plans animés avec son sur votre GPU NVIDIA ; nécessite environ 200 Go de modèles aux licences propres",
    es: 'Estudio gratuito de código abierto para Linux que, según el creador, renderiza planos animados con sonido en tu GPU NVIDIA; requiere unos 200 GB de modelos con licencias propias',
    pt: 'Estúdio gratuito de código aberto para Linux que, segundo o criador, renderiza planos animados com som na sua GPU NVIDIA; exige cerca de 200 GB de modelos com licenças próprias',
    ja: '制作者によると、自分のNVIDIA GPUで音付きアニメーションのショットをレンダリングする無料のオープンソースLinuxスタジオ。独自ライセンスのモデル約200GBが必要',
    zh: '免费开源的 Linux 工作室，据开发者称可在你自己的 NVIDIA GPU 上渲染带声音的动画镜头；需要约 200GB、各有独立许可证的模型文件',
    ar: 'استوديو Linux مجاني ومفتوح المصدر يُصيّر بحسب المطوّر لقطات رسوم متحركة بالصوت على بطاقة NVIDIA الخاصة بك؛ ويحتاج نحو 200 جيجابايت من ملفات النماذج ذات التراخيص الخاصة',
    ko: '제작자에 따르면 내 NVIDIA GPU에서 소리가 있는 애니메이션 샷을 렌더링하는 무료 오픈 소스 Linux 스튜디오. 별도 라이선스가 붙은 모델 파일 약 200GB 필요',
  },
  compare: { videoGeneration: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'phasyn-studio-review',
  pqReview: { date: '2026-12-25', version: '1.2.0', versionSourceUrl: 'https://github.com/phasyn/phasyn-studio/releases/tag/v1.2.0' },
  verdict: 'Best for people who already run Linux with an NVIDIA card, have hundreds of gigabytes free and have read the model licenses; limited by Linux-only support, a personal one-maker project with several unfinished features, license terms that bar the H3 model in the EU, UK, South Korea and the US, and video quality and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // release v1.2.0
  lastUpstreamUpdateSource: 'https://github.com/phasyn/phasyn-studio/releases/tag/v1.2.0',
}
