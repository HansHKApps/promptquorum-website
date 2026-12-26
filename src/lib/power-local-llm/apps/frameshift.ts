// Local AI App Directory — FrameShift by Gaurox (layer: free FFmpeg GUI with local AI tools for Windows, Explorer right-click menu).
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from gaurox.dev/frameshift (robots.txt allows all) and the Gaurox/FrameShift README, release v1.25.1 and commit list.
// GPL v3; Windows 10/11 x64 only; AI models download on demand; optional BRIA RMBG 3.0 / Fibo 2.0 Edit Turbo are CC BY-NC 4.0 (non-commercial, gated).
// HQ flag: not set. The site shows only "© 2026 Gaurox"; no privacy policy, terms or imprint page exists to read; no country given.
// Last upstream update: release v1.25.1, 2026-12-18 (GitHub) -> NOT stale.
// Category compare: listed in the video-editing and photo-editing topic comparisons (2026-12-26).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'frameshift',
  name: 'FrameShift',
  categories: ['editing-upscaling', 'video-editing'],
  interfaces: ['desktop'],
  locality: 'local', // README: all processing on your machine; internet only for optional model downloads
  platforms: ['win'],
  worksWith: null,
  engine: 'builtin', // bundles FFmpeg/FFprobe and runs Real-ESRGAN, RIFE, Whisper and other models itself
  license: 'GPL-3.0 (app); optional BRIA models CC BY-NC 4.0',
  price: 'free', // README: completely free, no subscription; optional donation link
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // DirectML GPU with CPU fallback; BRIA option needs NVIDIA CUDA (32 GB+ VRAM recommended by BRIA)
  stars: 109,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'gaurox.dev',
  storeLinks: {
    web: 'https://gaurox.dev/frameshift/',
    github: 'https://github.com/Gaurox/FrameShift',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: README and site offer a self-contained Windows .exe installer on the GitHub releases page; AI models download on demand after install; the optional BRIA models need a manual gated download and Python 3.11/3.12 with CUDA; installer signing not stated; nothing downloaded or run',
  tagline: {
    en: 'Free GPL v3 Windows app that adds FFmpeg tools and local AI upscaling, subtitles and background removal to the right-click menu; AI models download after install',
    de: 'Kostenlose Windows-App unter GPL v3, die FFmpeg-Werkzeuge und lokale KI für Hochskalieren, Untertitel und Hintergrundentfernung ins Rechtsklickmenü bringt; KI-Modelle laden nach der Installation',
    fr: "Appli Windows gratuite sous GPL v3 qui ajoute au clic droit des outils FFmpeg et de l'IA locale pour l'agrandissement, les sous-titres et le détourage ; modèles IA téléchargés après l'installation",
    es: 'App gratuita para Windows con licencia GPL v3 que añade al clic derecho herramientas de FFmpeg e IA local para escalar, subtitular y quitar fondos; los modelos de IA se descargan tras instalar',
    pt: 'App gratuito para Windows sob GPL v3 que adiciona ao clique direito ferramentas FFmpeg e IA local para ampliar, legendar e remover fundo; os modelos de IA baixam após a instalação',
    ja: '右クリックメニューにFFmpegツールと、高解像度化・字幕・背景除去のローカルAIを追加する無料GPL v3のWindowsアプリ。AIモデルは導入後にダウンロード',
    zh: '免费的 GPL v3 Windows 应用，在右键菜单中加入 FFmpeg 工具和本地 AI 放大、字幕、去背景功能；AI 模型安装后再下载',
    ar: 'تطبيق Windows مجاني بترخيص GPL v3 يضيف إلى قائمة النقر الأيمن أدوات FFmpeg وذكاءً اصطناعيًا محليًا للتكبير والترجمة وإزالة الخلفية؛ وتُنزَّل نماذج الذكاء الاصطناعي بعد التثبيت',
    ko: '오른쪽 클릭 메뉴에 FFmpeg 도구와 업스케일·자막·배경 제거용 로컬 AI를 추가하는 무료 GPL v3 Windows 앱. AI 모델은 설치 후 다운로드',
  },
  reviewSlug: 'frameshift-review',
  pqReview: { date: '2026-12-25', version: '1.25.1', versionSourceUrl: 'https://github.com/Gaurox/FrameShift/releases/tag/v1.25.1' },
  verdict: 'Best for Windows users who want everyday media tasks and local AI tools from the right-click menu; limited by Windows-only support, AI models that download after install, non-commercial BRIA options and no privacy or terms page.',
  compare: { captions: true, upscaling: true, backgroundRemoval: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // release v1.25.1
  lastUpstreamUpdateSource: 'https://github.com/Gaurox/FrameShift/releases/tag/v1.25.1',
}
