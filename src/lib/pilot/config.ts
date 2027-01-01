// 10-language pilot (2027-01-01): ten articles translated into ten extra languages to measure which earns Google clicks.
// This file is the single source of truth for the (article, language) pairs. Pilot languages are deliberately NOT part of
// the core locale list or the Language type, so search, hubs, MCP, llms.txt and marketing copy never see them.

export const PILOT_LANGS = {
  tr: { htmlLang: 'tr', name: 'Türkçe', dateLocale: 'tr-TR', ogLocale: 'tr_TR', flag: 'tr' },
  ru: { htmlLang: 'ru', name: 'Русский', dateLocale: 'ru-RU', ogLocale: 'ru_RU', flag: 'ru' },
  id: { htmlLang: 'id', name: 'Bahasa Indonesia', dateLocale: 'id-ID', ogLocale: 'id_ID', flag: 'id' },
  hi: { htmlLang: 'hi', name: 'हिन्दी', dateLocale: 'hi-IN', ogLocale: 'hi_IN', flag: 'in' },
  vi: { htmlLang: 'vi', name: 'Tiếng Việt', dateLocale: 'vi-VN', ogLocale: 'vi_VN', flag: 'vn' },
  'zh-tw': { htmlLang: 'zh-Hant', name: '繁體中文', dateLocale: 'zh-TW', ogLocale: 'zh_TW', flag: 'tw' },
  nl: { htmlLang: 'nl', name: 'Nederlands', dateLocale: 'nl-NL', ogLocale: 'nl_NL', flag: 'nl' },
  it: { htmlLang: 'it', name: 'Italiano', dateLocale: 'it-IT', ogLocale: 'it_IT', flag: 'it' },
  pl: { htmlLang: 'pl', name: 'Polski', dateLocale: 'pl-PL', ogLocale: 'pl_PL', flag: 'pl' },
  th: { htmlLang: 'th', name: 'ไทย', dateLocale: 'th-TH-u-ca-gregory', ogLocale: 'th_TH', flag: 'th' },
} as const

export type PilotLang = keyof typeof PILOT_LANGS
export const PILOT_LANG_CODES = Object.keys(PILOT_LANGS) as PilotLang[]

const ALL: PilotLang[] = PILOT_LANG_CODES

/** Key = English path of the source article; value = pilot languages that have a translation. */
export const PILOT_ARTICLES: Record<string, PilotLang[]> = {
  '/power-local-llm/uncensored-local-llm-creative-writing-ethics': ALL,
  '/power-local-llm/locally-uncensored-review': ALL,
  '/local-llms/best-cpu-only-llm': ALL,
  '/local-llms/small-local-llm-models': ALL,
  '/local-llms/best-local-llms': ALL,
  '/local-llms/fastest-local-llms-low-end-pcs': ALL,
  '/smart-home/best-mini-pc-home-assistant-local-ai': ALL,
  '/power-local-llm/strata-review': ALL,
  '/power-local-llm/best-local-llm-creative-writing': ALL,
  '/power-local-llm/best-local-llm-apps-android': ALL,
}

export const pilotLangsFor = (enPath: string): PilotLang[] => PILOT_ARTICLES[enPath] ?? []
export const pilotUrl = (lang: PilotLang, enPath: string) => `https://www.promptquorum.com/${lang}${enPath}`

/** hreflang entries (value → absolute URL) for the pilot versions of a path; empty for every other page. */
export const pilotHreflang = (enPath: string): Record<string, string> =>
  Object.fromEntries(pilotLangsFor(enPath).map((l) => [PILOT_LANGS[l].htmlLang, pilotUrl(l, enPath)]))

/** The same cluster/slug pairs, for one language's generateStaticParams. */
export const pilotParams = (lang: PilotLang) =>
  Object.entries(PILOT_ARTICLES)
    .filter(([, langs]) => langs.includes(lang))
    .map(([path]) => ({ cluster: path.split('/')[1]!, slug: path.split('/')[2]! }))
