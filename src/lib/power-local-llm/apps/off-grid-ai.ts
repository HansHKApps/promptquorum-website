// Local AI App Directory — Off Grid AI (layer: mobile / cross-platform)
// Added manually — has a full PromptQuorum review (off-grid-ai-review),
// so tagline/url/license/platforms are sourced from that article and from
// direct verification against getoffgridai.co and GitHub, not TODO placeholders.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'off-grid-ai',
  name: 'Off Grid AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile', 'desktop'],
  exposesApi: true, // OpenAI-/Ollama-compatible API server documented — checked 2026-11-01: https://getoffgridai.co
  locality: 'local',
  platforms: ['ios', 'android', 'mac', 'win', 'linux'], // desktop Linux (x64, Ubuntu 24.04+) per github.com/off-grid-ai/OGAD README — verified 2026-12-04
  worksWith: null,
  engine: 'builtin',
  license: 'MIT (mobile) / AGPL-3.0 (desktop)', // OGAM = MIT, OGAD = AGPL-3.0 open core, Pro closed-source — verified on both GitHub repos 2026-12-04
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // per getoffgridai.co: no numeric RAM/VRAM minimum is published; the site cites only speed metrics ("15-30 tok/s on flagship devices," NPU/Core ML acceleration on iOS), so whether it is ever CPU-only is unclear — verified 2026-09-13
  stars: 3747, // GitHub OGAM (mobile) repo star count, verified directly against github.com/off-grid-ai/OGAM
  addedDate: '2026-09-12',
  status: 'listed',
  uses: ['phone', 'chat', 'image'],
  url: 'getoffgridai.co',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/off-grid-private-ai-chat/id6759299882',
    googlePlay: 'https://play.google.com/store/apps/details?id=ai.offgridmobile',
    github: 'https://github.com/off-grid-ai/OGAM',
    web: 'https://getoffgridai.co',
  },
  tagline: {
    en: 'Free, open-core, cross-platform local AI for iOS, Android, macOS, Windows, and Linux',
    de: 'Kostenlose, plattformübergreifende lokale KI mit offenem Kern für iOS, Android, macOS, Windows und Linux',
    fr: 'IA locale gratuite, open core et multiplateforme pour iOS, Android, macOS, Windows et Linux',
    ja: 'iOS・Android・macOS・Windows・Linux対応の無料オープンコアのクロスプラットフォームローカルAI',
    zh: '面向iOS、Android、macOS、Windows和Linux的免费开放核心跨平台本地AI',
    es: 'IA local gratuita, open core y multiplataforma para iOS, Android, macOS, Windows y Linux',
    pt: 'IA local gratuita, open core e multiplataforma para iOS, Android, macOS, Windows e Linux',
    ar: 'ذكاء اصطناعي محلي مجاني بنواة مفتوحة وعابر للمنصات لـ iOS وAndroid وmacOS وWindows وLinux',
    ko: 'iOS, Android, macOS, Windows, Linux용 무료 오픈 코어 크로스플랫폼 로컬 AI',
  },
  reviewSlug: 'off-grid-ai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { builtInEngine: true, ollama: true, fileChat: true, voice: true, offline: true, visionInput: true },
  lastVerifiedDate: '2026-12-04',
  lastUpstreamUpdate: '2026-12-04', // GitHub API (newer of latest release 2026-12-02 and last push 2026-12-04), read 2026-12-04
  lastUpstreamUpdateSource: 'https://github.com/off-grid-ai/OGAM',
}
