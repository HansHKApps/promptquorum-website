// PDF Craft — OOMOL's scanned-PDF to Markdown/EPUB Python library with a hosted service.
// Sources read 2026-12-25: pdfcraft.ai (home, about, recharge, download, self-hosted blog), github.com/oomol-lab/pdf-craft
// (MIT, README, docs/en, last commit 2026-12-18), PyPI 2.7.1 (2026-12-12), oomol.com/privacy (2026-07-16). No hands-on testing.
// Local OCR needs a CUDA NVIDIA GPU; the default install and the website use remote OCR.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pdf-craft',
  name: 'PDF Craft',
  categories: ['ocr-document-parsing', 'sdks-libraries'],
  interfaces: ['library'],
  locality: 'hybrid', // local OCR with pdf-craft[local] + CUDA; remote OCR by default; hosted service on pdfcraft.ai
  platforms: ['linux', 'mac', 'win'], // library; on macOS only remote OCR (no CUDA)
  worksWith: ['DeepSeek OCR', 'Unlimited OCR', 'MiniCPM-OCR', 'OpenAI-compatible APIs'],
  engine: 'library',
  license: 'MIT',
  price: 'freemium', // library free; hosted service and vendor OCR are billed
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 6979, // GitHub API 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'pdfcraft.ai',
  hqCountry: 'HK',
  hqCountrySource: 'https://oomol.com/privacy',
  storeLinks: { web: 'https://pdfcraft.ai', github: 'https://github.com/oomol-lab/pdf-craft' },
  installEffort: 'terminal-setup',
  installOn: ['linux', 'win'],
  installEvidence: 'docs/en/INSTALLATION.md: pip install "pdf-craft[local]" with Poppler, CUDA NVIDIA GPU and matching PyTorch for local OCR; checked 2026-12-25',
  tagline: {
    en: 'MIT-licensed Python library that turns scanned PDFs into Markdown or EPUB; local OCR needs an NVIDIA GPU, the default install uses remote OCR',
    de: 'Python-Bibliothek unter MIT-Lizenz für Scans zu Markdown oder EPUB; lokale OCR braucht eine NVIDIA-GPU, die Standardinstallation nutzt entfernte OCR',
    fr: 'Bibliothèque Python MIT qui convertit des PDF numérisés en Markdown ou EPUB ; OCR local avec GPU NVIDIA, OCR distant par défaut',
    es: 'Biblioteca Python con licencia MIT que convierte PDF escaneados en Markdown o EPUB; OCR local con GPU NVIDIA, remoto por defecto',
    pt: 'Biblioteca Python sob licença MIT que converte PDFs digitalizados em Markdown ou EPUB; OCR local com GPU NVIDIA, remoto por padrão',
    ja: 'スキャンPDFをMarkdownやEPUBに変換するMITライセンスのPythonライブラリ。端末内OCRはNVIDIA GPUが必要で、標準は外部OCR',
    zh: '将扫描PDF转为Markdown或EPUB的MIT许可Python库；本地OCR需NVIDIA显卡，默认安装使用远程OCR',
    ar: 'مكتبة Python برخصة MIT تحوّل PDF الممسوح إلى Markdown أو EPUB؛ التعرف المحلي يحتاج NVIDIA والافتراضي بعيد',
    ko: '스캔 PDF를 Markdown·EPUB로 바꾸는 MIT 라이선스 Python 라이브러리. 로컬 OCR은 NVIDIA GPU 필요, 기본은 원격 OCR',
  },
  compare: { inputFormats: 'PDF, EPUB', outputFormats: ['Markdown', 'EPUB', 'Translated PDF'], ocr: true, tableExtraction: true, languageBindings: 1 },
  reviewSlug: 'pdf-craft-review',
  pqReview: { date: '2026-12-25', version: '2.7.1', versionSourceUrl: 'https://pypi.org/project/pdf-craft/2.7.1/' },
  verdict: 'Best for Python users converting scanned books who have an NVIDIA CUDA GPU or accept sending pages to an OCR service; the default install and the hosted website are not local, and PromptQuorum did not test conversion quality.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-28', // latest code commit (read 2027-01-01); release 2.7.1 is 2026-12-12
  lastUpstreamUpdateSource: 'https://github.com/oomol-lab/pdf-craft/commits/main',
}
