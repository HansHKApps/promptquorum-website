// Local AI App Directory — AVCLabs Photo Enhancer AI: Windows and Mac batch photo enhancer (layer: desktop app, Images & Video / Editing & upscaling)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. Not hands-on tested; no installer downloaded or run.
// Facts read 2026-12-25 from the vendor: avclabs.com/photo-enhancer-ai.html (features, requirements, "All photo enhancements are processed locally", trial: limited watermarked exports),
// user guide (model download after install, CPU-only mode without an NVIDIA GPU), Windows/Mac version history (V4.1.0 2026-12-23 / 2026-12-25), purchase page, FAQ (one PC per licence, Mac licensed separately), refund, privacy, terms.
// HQ: conflicting (contact page: New York office; terms: AVCLabs Inc. owned by RICHART TECHNOLOGIES CO., LIMITED; avclabs.jp: AVCLABS SOFTWARE PTE. LTD., Singapore) -> flag left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'avclabs-photo-enhancer',
  name: 'AVCLabs Photo Enhancer AI',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local', // vendor: all photo enhancements are processed locally; models and components are downloaded after install
  platforms: ['mac', 'win'],
  worksWith: [],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'paid', // $19.95/month, $79.95/year, $99.90 perpetual (purchase page 2026-12-25); limited watermarked trial
  hardware: { ramGb: 16, vramGb: null, cpuOnly: true }, // user guide: CPU-only mode when no NVIDIA GPU is detected
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'avclabs.com',
  storeLinks: {
    web: 'https://www.avclabs.com/photo-enhancer-ai.html',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'avclabs.com/photo-enhancer-ai.html checked 2026-12-25: direct downloads download.avclabs.com/photo-enhancer-ai.exe and .dmg; user guide: AI models and components download after installation',
  tagline: {
    en: 'Paid Windows and Mac batch photo enhancer for upscaling, denoising and colorizing; per its user guide it runs on the CPU when no NVIDIA GPU is detected',
    de: 'Kostenpflichtiges Stapelprogramm für Windows und Mac zum Hochskalieren, Entrauschen und Kolorieren; ohne erkannte NVIDIA-GPU läuft es laut Handbuch auf der CPU',
    fr: 'Logiciel payant par lots pour Windows et Mac (agrandissement, débruitage, colorisation) ; sans GPU NVIDIA détecté, il tourne sur le processeur selon son guide',
    ja: '拡大・ノイズ除去・カラー化を行うWindows・Mac向け有料一括写真補正ソフト。説明書によればNVIDIA GPUがない場合はCPUで動作',
    zh: '付费的 Windows 与 Mac 批量照片增强软件，支持放大、降噪和上色；据用户指南，检测不到 NVIDIA 显卡时用 CPU 运行',
    es: 'Mejorador de fotos por lotes de pago para Windows y Mac: amplía, quita ruido y colorea; según su guía, sin GPU NVIDIA usa la CPU',
    pt: 'Melhorador de fotos em lote pago para Windows e Mac: amplia, remove ruído e colore; segundo o guia, sem GPU NVIDIA usa a CPU',
    ar: 'برنامج مدفوع لتحسين الصور دفعة واحدة على Windows وMac: تكبير وإزالة ضوضاء وتلوين؛ ودون بطاقة NVIDIA يعمل بالمعالج حسب دليله',
    ko: '확대·노이즈 제거·채색을 하는 Windows·Mac용 유료 일괄 사진 보정 프로그램. 설명서에 따르면 NVIDIA GPU가 없으면 CPU로 동작',
  },
  reviewSlug: 'avclabs-photo-enhancer-review',
  pqReview: {
    date: '2026-12-25',
    version: '4.1.0',
    versionSourceUrl: 'https://www.avclabs.com/version-history/photo-enhancer-ai-win.html',
  },
  verdict: 'Best for Windows or Mac users who want guided batch photo enhancement that the vendor says runs locally; limited by closed source, paid per-PC and per-OS licences, and CPU-only processing without an NVIDIA GPU.',
  compare: { upscaling: true, denoise: true, backgroundRemoval: true, faceTools: true, batch: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // Mac version history V4.1.0, read 2026-12-25
  lastUpstreamUpdateSource: 'https://www.avclabs.com/version-history/photo-enhancer-ai-mac.html',
}
