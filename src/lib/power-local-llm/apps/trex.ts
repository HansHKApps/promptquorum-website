// Local AI App Directory — TRex by Ameba Labs (macOS screen OCR menu bar app). Added 2026-12-25, independent entry, no founder badge.
// Facts and sources: docs/name-search-facts/trex.md. Not installed or tested by PromptQuorum. No HQ flag: the site has no privacy text or imprint naming a country.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'trex',
  name: 'TRex',
  categories: ['ocr-document-parsing'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // Apple Vision by default; LLM OCR and post-processing are opt-in
  platforms: ['mac'],
  worksWith: ['Apple Vision', 'Tesseract', 'Ollama', 'OpenAI API', 'Anthropic API', 'Apple Intelligence'],
  engine: 'both',
  license: 'MIT',
  price: 'free', // GitHub/Homebrew build free; Mac App Store copy US $7.99 one-time (8,99 € DE, ¥1,300 JP, R$ 49,90 BR, ₩12,000 KR), read 2026-12-25
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 1987, // GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'image'],
  url: 'ameba.co/trex',
  storeLinks: { web: 'https://ameba.co/trex', github: 'https://github.com/amebalabs/TRex', appStore: 'https://apps.apple.com/us/app/trex-easy-ocr/id1554515538' },
  installEffort: 'installer',
  installEvidence: 'ameba.co/trex links the Mac App Store and GitHub Releases; release v2.1.0 ships TRex-2.1.0.zip; `brew install --cask trex`; checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free open-source Mac menu bar OCR for text on screen; Apple Vision on device by default, optional language model OCR',
    de: 'Kostenlose quelloffene Bildschirm-OCR für die Mac-Menüleiste; standardmäßig Apple Vision auf dem Gerät, Sprachmodell optional',
    fr: "OCR d'écran open source et gratuit dans la barre des menus du Mac ; Apple Vision en local par défaut, modèle de langage en option",
    ja: '画面の文字を読む無料オープンソースのMac用OCR。標準は端末内のApple Vision、言語モデルは任意',
    zh: '免费开源的 Mac 菜单栏屏幕 OCR；默认使用本机 Apple Vision，可选语言模型',
    es: 'OCR de pantalla gratuito y de código abierto para la barra de menús del Mac; Apple Vision local por defecto y modelo de lenguaje opcional',
    pt: 'OCR de tela grátis e de código aberto na barra de menus do Mac; Apple Vision local por padrão e modelo de linguagem opcional',
    ar: 'أداة مجانية مفتوحة المصدر لقراءة نص الشاشة على Mac؛ Apple Vision على الجهاز افتراضياً ونموذج لغوي اختياري',
    ko: '화면 글자를 읽는 무료 오픈 소스 Mac 메뉴 막대 OCR. 기본은 기기 내 Apple Vision, 언어 모델은 선택',
  },
  compare: { inputFormats: 'Screen captures, images', outputFormats: ['Plain text', 'Markdown', 'CSV', 'TSV', 'JSON'], ocr: true, tableExtraction: true },
  reviewSlug: 'trex-review',
  pqReview: { date: '2026-12-25', version: '2.1.0', versionSourceUrl: 'https://github.com/amebalabs/TRex/releases/tag/v2.1.0' },
  verdict: 'For Mac users who want quick screen-to-clipboard OCR that stays on the device by default; if LLM OCR is on, version 2.1.0 sends images to the configured provider, so check the active engine.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://github.com/amebalabs/TRex/releases/tag/v2.1.0',
}
