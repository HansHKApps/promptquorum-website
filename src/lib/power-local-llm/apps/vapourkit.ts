// Local AI App Directory — Vapourkit by Kim2091 (layer: AI video upscaling and restoration front end for VapourSynth, Windows and Linux).
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from vapourkit.app (robots.txt returns 404 = no rules; home, introduction, installation, models/licensing) and the
// Kim2091/vapourkit README, release v2.1.0 and commit list. GPL-3.0 app; bundled models mostly CC BY-NC-SA 4.0 (non-commercial).
// HQ flag: not set. The site shows only "Copyright © 2026 Kim2091"; no privacy policy, terms or imprint page exists to read; no country given.
// Last upstream update: release v2.1.0, 2026-11-08 (GitHub); a substantive fix commit followed on 2026-12-10 -> NOT stale.
// The Windows download is a Ko-fi page (ko-fi.com/s/2e5ebd456d), not read in this run; Linux builds are on the separate vapourkit-nightly repository.
// Category compare: image-video-generation / ai-video-editing segment articles do not list Vapourkit by name, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vapourkit',
  name: 'Vapourkit',
  categories: ['editing-upscaling', 'video-editing'],
  interfaces: ['desktop'],
  locality: 'local', // upscaling runs on your own GPU via TensorRT, DirectML, NCNN Vulkan or MIGraphX; setup downloads runtime, models and FFmpeg once
  platforms: ['win', 'linux'],
  worksWith: null,
  engine: 'builtin', // bundles VapourSynth, vs-mlrt and ONNX model support; own inference backends
  license: 'GPL-3.0 (app); bundled models mostly CC BY-NC-SA 4.0',
  price: 'free', // site: free and open source, optional donations via Ko-fi
  hardware: { ramGb: 8, vramGb: 6, cpuOnly: false }, // README: 8 GB RAM or more, 6 GB VRAM or more recommended; 15 GB free (NVIDIA) / 10 GB (others)
  stars: 110,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'vapourkit.app',
  storeLinks: {
    web: 'https://www.vapourkit.app/',
    github: 'https://github.com/Kim2091/vapourkit',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: README Windows steps "Download Vapourkit and extract the archive or run the installer", then Start Setup; the download link goes to a Ko-fi page (not opened); Linux is an AppImage on the nightly releases page (testing builds), stable Linux builds not posted yet; nothing downloaded or run',
  tagline: {
    en: 'Free GPL-3.0 video upscaler and restorer for Windows and Linux that runs AI models on your own GPU; most bundled models are non-commercial',
    de: 'Kostenloser Video-Upscaler und -Restaurator unter GPL-3.0 für Windows und Linux, der KI-Modelle auf Ihrer GPU ausführt; die meisten mitgelieferten Modelle sind nicht kommerziell',
    fr: "Upscaler et restaurateur vidéo gratuit sous GPL-3.0 pour Windows et Linux qui exécute des modèles d'IA sur votre GPU ; la plupart des modèles fournis sont non commerciaux",
    es: 'Escalador y restaurador de vídeo gratuito con licencia GPL-3.0 para Windows y Linux que ejecuta modelos de IA en tu GPU; la mayoría de los modelos incluidos son no comerciales',
    pt: 'Ampliador e restaurador de vídeo gratuito sob GPL-3.0 para Windows e Linux que executa modelos de IA na sua GPU; a maioria dos modelos incluídos é não comercial',
    ja: '自分のGPUでAIモデルを動かすWindows／Linux向けの無料GPL-3.0動画アップスケーラー・修復ツール。同梱モデルの多くは非商用',
    zh: '免费的 GPL-3.0 视频放大与修复工具，支持 Windows 和 Linux，在你自己的 GPU 上运行 AI 模型；多数内置模型为非商用许可',
    ar: 'أداة مجانية بترخيص GPL-3.0 لتكبير الفيديو وترميمه على Windows وLinux تشغّل نماذج الذكاء الاصطناعي على وحدة GPU الخاصة بك؛ ومعظم النماذج المضمّنة غير تجارية',
    ko: '내 GPU에서 AI 모델을 실행하는 Windows·Linux용 무료 GPL-3.0 영상 업스케일·복원 도구. 내장 모델 대부분은 비상업용',
  },
  reviewSlug: 'vapourkit-review',
  pqReview: { date: '2026-12-25', version: '2.1.0', versionSourceUrl: 'https://github.com/Kim2091/vapourkit/releases/tag/v2.1.0' },
  verdict: 'Best for people with a Windows PC and a recent GPU who upscale personal videos and accept non-commercial model licenses; limited by Linux builds that are nightly only, a Ko-fi download page, no privacy or terms page and speed and quality claims PromptQuorum could not check.',
  compare: { upscaling: true, batch: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-10', // newest commit on main 2026-12-10 (latest release v2.1.0 2026-11-08), read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/Kim2091/vapourkit/commits/main',
}
