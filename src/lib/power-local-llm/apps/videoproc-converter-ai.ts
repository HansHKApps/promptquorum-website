// Local AI App Directory — VideoProc Converter AI (Digiarty Software): AI video/image/audio enhancer and converter for Windows and macOS.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: videoproc-converter-ai-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: videoproc.com/video-converting-software (+ /guide-win/tech-specs, /guide-win/how-to-use-ai-agent, /how-to-use-mcp,
// /buy, /buy-mac, /ui/update-history), de/fr/es buy pages (EUR), /company/end-user-license-agreement and /company/privacy-policy.
// HQ: the EULA says it is signed in Chengdu, Sichuan and governed by mainland PRC law -> CN. The privacy policy names no country.
// Last upstream update: 2026-12-21 (V9.0.1 in the version history) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'videoproc-converter-ai',
  name: 'VideoProc Converter AI',
  categories: ['editing-upscaling', 'video-editing'],
  interfaces: ['desktop'],
  locality: 'hybrid', // maker: videos and images are processed locally; the built-in AI Agent calls an LLM API provider that the user configures
  platforms: ['mac', 'win'],
  worksWith: ['Claude Code', 'Codex', 'Cursor'], // MCP guide
  engine: 'builtin', // ships its own enhancement models ("30+ AI models")
  license: 'Proprietary (closed source)', // EULA: licensed, not sold
  price: 'paid', // Premium 365 $34.95/yr, lifetime $54.95 (discounted, US buy page 2026-12-25); free trial with limits
  hardware: { ramGb: 4, vramGb: null, cpuOnly: false, variesByModel: true }, // tech specs: 4 GB RAM minimum, 8-16 GB recommended
  stars: null, // no public repository
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'audio'],
  url: 'videoproc.com/video-converting-software',
  storeLinks: { web: 'https://www.videoproc.com/video-converting-software/' },
  installEffort: 'installer',
  installEvidence: 'videoproc.com product page: download links videoproc-converter-ai-v8.exe / .dmg and V9.0 download buttons; checked 2026-12-25 (files not downloaded)',
  hqCountry: 'CN',
  hqCountrySource: 'https://www.videoproc.com/company/end-user-license-agreement.htm',
  tagline: {
    en: 'AI video, image and audio enhancer and converter for Windows and Mac that, per the maker, processes files on your computer; paid, with a limited free trial',
    de: 'KI-Aufwerter und Konverter für Video, Bild und Audio unter Windows und Mac, der laut Hersteller Dateien lokal verarbeitet; kostenpflichtig mit begrenzter Testversion',
    fr: 'Améliorateur et convertisseur IA de vidéos, images et audio pour Windows et Mac qui, selon l\'éditeur, traite les fichiers sur votre ordinateur ; payant, essai limité',
    ja: 'メーカーによるとPC内でファイルを処理する、Windows・Mac向けの動画・画像・音声AI補正と変換ソフト。有料で、制限付きの無料体験版あり',
    zh: '适用于 Windows 和 Mac 的视频、图像和音频 AI 增强与转换软件，厂商称在本机处理文件；付费，提供受限的免费试用',
    es: 'Mejorador y conversor con IA de vídeo, imagen y audio para Windows y Mac que, según el fabricante, procesa los archivos en tu equipo; de pago, con prueba limitada',
    pt: 'Aprimorador e conversor de vídeo, imagem e áudio com IA para Windows e Mac que, segundo o fabricante, processa os arquivos no seu computador; pago, com teste limitado',
    ar: 'أداة تحسين وتحويل للفيديو والصور والصوت بالذكاء الاصطناعي لنظامي Windows وMac، تقول الشركة إنها تعالج الملفات على جهازك؛ مدفوعة مع تجربة محدودة',
    ko: '제조사에 따르면 파일을 PC 안에서 처리하는 Windows·Mac용 동영상·이미지·오디오 AI 향상 및 변환 프로그램. 유료이며 제한된 무료 체험 제공',
  },
  reviewSlug: 'videoproc-converter-ai-review',
  pqReview: { date: '2026-12-25', version: '9.0.1', versionSourceUrl: 'https://www.videoproc.com/video-converting-software/ui/update-history.htm' },
  compare: { upscaling: true, denoise: true, faceTools: true, batch: true, mcp: true },
  verdict: 'Best for Windows or Mac users who want upscaling, stabilization and conversion in one paid desktop app that works on local files; limited by closed source, trial caps, a licence text restricted to personal non-commercial use, DVD ripping missing from V9.0 and quality claims PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://www.videoproc.com/video-converting-software/ui/update-history.htm',
}
