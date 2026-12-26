// Local AI App Directory — talat (Lumikey LTD): on-device meeting note-taker for Mac and Windows.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: talat-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: talat.app home, /faq, /capabilities, /privacy (updated 2026-11-20), /terms, /about, /changelog (v1.18.0, 2026-12-14).
// Recording, transcription, speaker identification and summaries run on the computer by default (built-in model); cloud LLM with own key, sync and remote MCP are optional; a diagnostic ping is sent.
// HQ: footer "Lumikey LTD, UK company no. 16831420"; About page: two makers based in Yorkshire, England. Privacy policy and terms name no country -> GB from the About page.
// Last upstream update: 2026-12-14 (changelog v1.18.0) -> NOT stale.
// Prices are USD as billed by the vendor: $9/month, $89/year, $189 lifetime; 10-hour free trial; teams from 3 seats at $89 per seat per year.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'talat',
  name: 'talat',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['Ollama', 'Claude', 'ChatGPT', 'Obsidian'], // optional summary provider and MCP/export targets named on the homepage
  engine: 'both', // built-in speech and summary models; optional Ollama or cloud LLM with own key
  license: 'Proprietary (closed source)',
  price: 'paid', // 10-hour free trial, then $9/month, $89/year or $189 once (talat.app/faq, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // Mac needs Apple silicon (M1+) and macOS 15+; Windows 10/11; no RAM figure stated
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'talat.app',
  storeLinks: { web: 'https://talat.app' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: talat.app offers a Mac download (14 MB, macOS 15+ on Apple silicon) and a Windows download (15 MB, Windows 10+); files not downloaded',
  hqCountry: 'GB',
  hqCountrySource: 'https://talat.app/about',
  tagline: {
    en: 'Meeting note-taker for Mac and Windows that records calls without a bot and transcribes and summarises them on your computer; 10-hour free trial, then monthly, yearly or one-time',
    de: 'Meeting-Notizprogramm für Mac und Windows, das Anrufe ohne Bot aufnimmt und auf dem Computer transkribiert und zusammenfasst; 10 Stunden Testphase, danach monatlich, jährlich oder einmalig',
    fr: 'Appli de notes de réunion pour Mac et Windows qui enregistre les appels sans bot et les transcrit et résume sur l’ordinateur ; essai de 10 heures, puis mensuel, annuel ou paiement unique',
    ja: 'ボットなしで通話を録音し、コンピューター上で文字起こしと要約を行うMac・Windows向けの会議ノートアプリ。10時間の無料試用後は月額・年額・買い切り',
    zh: '适用于 Mac 和 Windows 的会议笔记应用，无需机器人即可录制通话，并在你的电脑上转写和生成摘要；10 小时免费试用，之后可按月、按年或一次性购买',
    es: 'App de notas de reuniones para Mac y Windows que graba llamadas sin bot y las transcribe y resume en tu ordenador; prueba de 10 horas, luego mensual, anual o pago único',
    pt: 'App de notas de reuniões para Mac e Windows que grava chamadas sem bot e as transcreve e resume no seu computador; teste de 10 horas, depois mensal, anual ou pagamento único',
    ar: 'تطبيق ملاحظات اجتماعات لنظامي Mac وWindows يسجّل المكالمات دون روبوت ويفرّغها ويلخصها على حاسوبك؛ تجربة 10 ساعات ثم اشتراك شهري أو سنوي أو دفعة واحدة',
    ko: '봇 없이 통화를 녹음하고 컴퓨터에서 전사·요약하는 Mac·Windows용 회의 노트 앱. 10시간 무료 체험 후 월간·연간·1회 결제',
  },
  reviewSlug: 'talat-review',
  pqReview: { date: '2026-12-25', version: '1.18.0', versionSourceUrl: 'https://talat.app/changelog' },
  verdict: 'Best for Apple silicon Mac and Windows users who want local meeting notes with a one-person licence and will keep the optional cloud summary, sync and remote MCP features off; limited by closed source, a disclosed diagnostic ping, a licence capped at three computers for new purchases and summary quality that PromptQuorum did not test.',
  compare: { languages: 33, speakerLabels: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://talat.app/changelog',
}
