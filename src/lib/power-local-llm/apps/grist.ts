// Local AI App Directory — Grist (layer: chat with data / relational spreadsheet-database; hosted, self-hosted server and desktop app).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: grist-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/gristlabs/grist-core (README, LICENSE, GitHub API, Releases, commits), github.com/gristlabs/grist-desktop (Releases),
// support.getgrist.com (AI Assistant, legacy AI Formula Assistant), getgrist.com (pricing, privacy policy, terms).
// Notes:
// - grist-core (Community edition), grist-desktop and grist-static are Apache-2.0. Grist Labs sells a full edition with extra features and runs the hosted service
//   (EULA at getgrist.com/terms); the full edition is free for individuals and organisations under US$ 1 million total annual income (activation key, pricing page).
// - AI: the current Assistant is cloud-based (question, schema and data go to OpenAI; docs name gpt-5.6-luna) and needs the hosted service or the full edition.
//   The legacy AI Formula Assistant (Community) uses ASSISTANT_* env variables; README: works with OpenAI, Llama and other models via OpenRouter or any
//   OpenAI-compatible endpoint; docs mention "self-hostable" models but name no local engine -> locality 'hybrid', no `compare` fields (no category segment).
// - Version: grist-core v1.7.23 (2026-11-28); grist-desktop v0.3.18 (2026-11-29).
// - HQ: privacy policy ("We are based in the United States", mailing address New York) and terms (New York law, address 93 4th Ave, New York).
// Last upstream update: 2026-12-17 (last substantive grist-core commit "Fix quick cut and paste of form elements (#2875)"; later commits on 2026-12-20 are
// Weblate translations only) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'grist',
  name: 'Grist',
  categories: ['chat-with-data'],
  interfaces: ['web', 'desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web', 'selfhosted'],
  worksWith: ['OpenAI API', 'OpenRouter'],
  engine: 'external',
  license: 'Apache-2.0 (Community edition); full edition adds features',
  price: 'freemium', // hosted Free plan; Pro $10/user/month ($8 annual), Business $30 ($24 annual); Community edition free (getgrist.com/pricing, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false },
  stars: 12232, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'getgrist.com',
  hqCountry: 'US',
  hqCountrySource: 'https://www.getgrist.com/privacy/',
  storeLinks: {
    web: 'https://www.getgrist.com',
    github: 'https://github.com/gristlabs/grist-core',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'grist-desktop v0.3.18 (2026-11-29) Releases: grist-desktop-0.3.18-mac-arm64.dmg, -mac-x64.dmg, -win-x64.exe, -linux-x86_64.AppImage and .flatpak; the hosted app at docs.getgrist.com needs no install and the README gives docker run -p 8484:8484 -it gristlabs/grist for self-hosting. Checked 2026-12-22.',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/gristlabs/grist-core/commits/main',
  pqReview: { date: '2026-12-22', version: '1.7.23', versionSourceUrl: 'https://github.com/gristlabs/grist-core/releases/tag/v1.7.23' },
  tagline: {
    en: 'Open-source relational spreadsheet with Python formulas that you can host yourself; its AI Assistant sends data to OpenAI unless you set another endpoint',
    de: 'Quelloffene relationale Tabellenkalkulation mit Python-Formeln zum Selbsthosten; der KI-Assistent sendet Daten an OpenAI, sofern Sie keinen anderen Endpunkt setzen',
    fr: 'Tableur relationnel open source à formules Python, auto-hébergeable ; son assistant IA envoie les données à OpenAI sauf si vous définissez un autre point d’accès',
    ja: 'Python数式を使えるセルフホスト可能なオープンソースのリレーショナル表計算。AIアシスタントは別のエンドポイントを設定しない限りOpenAIにデータを送ります',
    zh: '支持 Python 公式、可自托管的开源关系型电子表格；除非另设端点，其 AI 助手会把数据发送给 OpenAI',
    es: 'Hoja de cálculo relacional de código abierto con fórmulas Python y autoalojable; su asistente de IA envía datos a OpenAI salvo que fijes otro endpoint',
    pt: 'Planilha relacional de código aberto com fórmulas Python e hospedagem própria; o assistente de IA envia dados à OpenAI, a menos que você defina outro endpoint',
    ar: 'جدول بيانات علائقي مفتوح المصدر بصيغ Python وقابل للاستضافة الذاتية؛ مساعده الذكي يرسل البيانات إلى OpenAI ما لم تضبط نقطة نهاية أخرى',
    ko: 'Python 수식을 쓰고 직접 호스팅할 수 있는 오픈소스 관계형 스프레드시트. 다른 엔드포인트를 지정하지 않으면 AI 어시스턴트가 OpenAI로 데이터를 보냅니다',
  },
  reviewSlug: 'grist-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { naturalQuery: true, localLlm: true, dataFiles: true, charts: true, mcp: true },
  lastVerifiedDate: '2026-12-22',
}
