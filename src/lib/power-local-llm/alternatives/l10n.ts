import type { Localized } from './types'

/** Argument order matches directory-i18n.ts: en, de, fr, ja, zh, es, pt, ar, ko. */
export function l9(en: string, de: string, fr: string, ja: string, zh: string, es: string, pt: string, ar: string, ko: string): Localized {
  return { en, de, fr, ja, zh, es, pt, ar, ko }
}
