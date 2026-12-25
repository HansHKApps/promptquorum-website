// STranslate — Windows translation and OCR tool with service plugins.
// Sources read 2026-12-25: stranslate.zggsong.com (home, docs), github.com/STranslate/STranslate (LICENSE MIT, PRIVACY.md dated 2025-09-22,
// source, release v2.0.12 2026-11-21, last main commit 2026-12-09), STranslate.Plugin.Translate.Ollama / Ocr.Ollama repos.
// HQ: no country on any primary page -> no flag. No hands-on testing.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'stranslate',
  name: 'STranslate',
  categories: ['translation', 'vision-ocr'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local: MTranServer plugin, Ollama plugins, built-in WeChat OCR; online service plugins are included
  platforms: ['win'],
  worksWith: ['Ollama', 'MTranServer', 'OpenAI-compatible APIs', 'DeepL'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 9011, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'stranslate.zggsong.com',
  storeLinks: { web: 'https://stranslate.zggsong.com', github: 'https://github.com/STranslate/STranslate' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Release v2.0.12 assets STranslate-win-Setup.exe and STranslate-win-Portable.zip; install guide at stranslate.zggsong.com/docs/install/ (may request .NET 10 Desktop Runtime); checked 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed Windows tool that translates selected text and screenshots through plugin services, including a local MTranServer or Ollama',
    de: 'Kostenloses Windows-Tool unter MIT-Lizenz, das markierten Text und Screenshots über Plugin-Dienste übersetzt, auch lokal mit MTranServer oder Ollama',
    fr: 'Outil Windows gratuit sous licence MIT qui traduit texte sélectionné et captures via des plugins, y compris MTranServer ou Ollama en local',
    es: 'Herramienta gratuita para Windows con licencia MIT que traduce texto y capturas mediante plugins, también en local con MTranServer u Ollama',
    pt: 'Ferramenta gratuita para Windows, licença MIT, que traduz textos e capturas por plugins, inclusive localmente com MTranServer ou Ollama',
    ja: '選択文字やスクリーンショットをプラグインのサービスで翻訳する、MITライセンスの無料Windowsツール。MTranServerやOllamaのローカル利用にも対応',
    zh: '免费的Windows工具（MIT许可证），通过插件服务翻译划词和截图，支持本地MTranServer或Ollama',
    ar: 'أداة Windows مجانية برخصة MIT تترجم النص المحدد ولقطات الشاشة عبر خدمات الإضافات، ومنها MTranServer أو Ollama محليًا',
    ko: '선택한 글과 스크린샷을 플러그인 서비스로 번역하는 무료 MIT 라이선스 Windows 도구. 로컬 MTranServer와 Ollama 지원',
  },
  compare: { localEngine: true, ollama: true, apiServer: true, ocr: true },
  reviewSlug: 'stranslate-review',
  pqReview: { date: '2026-12-25', version: '2.0.12', versionSourceUrl: 'https://github.com/STranslate/STranslate/releases/tag/v2.0.12' },
  verdict: 'Best for Windows users who want a hotkey tool for text and screenshot translation and will set up services themselves; local use needs MTranServer or an Ollama model without the :cloud suffix, online services are also included, and PromptQuorum did not test quality or network traffic.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-09', // newer of release v2.0.12 (2026-11-21) and last main commit (2026-12-09)
  lastUpstreamUpdateSource: 'https://github.com/STranslate/STranslate/commits/main',
}
