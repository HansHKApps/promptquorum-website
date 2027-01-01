// Local AI App Directory — ebook2audiobook by Drew Thomasson (layer: web and command-line eBook-to-audiobook converter with local text-to-speech)
// Added 2026-12-25 (app intake; GitHub project without its own website, allowed by the owner). No maker outreach; no founder badge. No hands-on test.
// Sources (read 2026-12-25): github.com/DrewThomasson/ebook2audiobook (README, app.py, lib/conf.py, lib/conf_models.py, lib/classes/bug_reporter.py, releases, commits),
// huggingface.co/coqui/XTTS-v2 LICENSE.txt (Coqui Public Model License, non-commercial), MMS TTS model card (CC BY-NC 4.0).
// Version 26.12.31 (release published 2026-12-31). Last upstream update: 2026-12-31 (release and latest commit, read 2027-01-01) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ebook2audiobook',
  name: 'ebook2audiobook',
  categories: ['text-to-speech', 'voice-cloning'],
  interfaces: ['web', 'cli'],
  locality: 'local', // conversion runs on the computer; anonymised crash reports are on by default (DO_NOT_TRACK=1 disables)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['XTTSv2', 'Fairseq', 'Piper', 'Bark'],
  engine: 'builtin',
  license: 'Apache-2.0', // code only; default voice models are non-commercial
  price: 'free',
  hardware: { ramGb: 2, vramGb: 1, cpuOnly: true }, // README minimum; recommended 8 GB RAM / 4 GB VRAM
  stars: 20923,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'github.com/DrewThomasson/ebook2audiobook',
  storeLinks: {
    github: 'https://github.com/DrewThomasson/ebook2audiobook',
  },
  installEffort: 'one-command',
  installEvidence: 'README: pipx install ebook2audiobook (or pip, or clone and run the launcher); first start installs several GB of programs and models; checked 2026-12-25',
  installOn: ['mac', 'win', 'linux'],
  tagline: {
    en: 'Free tool that turns eBooks into audiobooks with local text-to-speech; default voices are non-commercial',
    de: 'Kostenloses Werkzeug: E-Books werden mit lokaler Sprachsynthese zu Hörbüchern; Standardstimmen nicht kommerziell',
    fr: 'Outil gratuit qui crée des livres audio à partir d’ebooks en local ; voix par défaut non commerciales',
    es: 'Herramienta gratuita que convierte ebooks en audiolibros en local; voces por defecto no comerciales',
    pt: 'Ferramenta gratuita que transforma ebooks em audiolivros localmente; vozes padrão não comerciais',
    ja: '電子書籍を端末内の音声合成でオーディオブックにする無料ツール。標準の声は非商用',
    zh: '用本地语音合成把电子书转成有声书的免费工具；默认语音仅限非商用',
    ar: 'أداة مجانية تحوّل الكتب الإلكترونية إلى كتب صوتية محليًا؛ الأصوات الافتراضية غير تجارية',
    ko: '로컬 음성 합성으로 전자책을 오디오북으로 바꾸는 무료 도구. 기본 음성은 비상업용',
  },
  reviewSlug: 'ebook2audiobook-review',
  pqReview: { date: '2027-01-01', version: '26.12.31', versionSourceUrl: 'https://github.com/DrewThomasson/ebook2audiobook/releases/tag/v26.12.31' },
  compare: { languages: 1696, voiceCloning: true, cpuUsable: true },
  verdict: 'Best for turning your own DRM-free books into personal audiobooks on your hardware; XTTSv2 and the web app’s starting Fairseq MMS voices allow non-commercial use only, and anonymised crash reports are on by default.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/DrewThomasson/ebook2audiobook/commits',
}
