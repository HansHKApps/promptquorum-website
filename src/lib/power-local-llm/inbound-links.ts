import type { Language } from '@/lib/blog/blogContent'
// Generated data: node scripts/review-improve/gen-inbound.mjs <gsc-pages.json>
import data from './inbound-links.json'

const HEADING: Record<Language, string> = {
  en: 'More reviews in this field',
  de: 'Weitere Reviews aus diesem Bereich',
  fr: 'Autres présentations dans ce domaine',
  es: 'Más reseñas de este campo',
  pt: 'Mais análises desta área',
  ja: '同じ分野のレビュー',
  zh: '同类工具介绍',
  ar: 'مراجعات أخرى في هذا المجال',
  ko: '같은 분야의 다른 리뷰',
}

const ANCHOR: Record<Language, (name: string) => string> = {
  en: (n) => `${n} review`,
  de: (n) => `Review zu ${n}`,
  fr: (n) => `Présentation de ${n}`,
  es: (n) => `Reseña de ${n}`,
  pt: (n) => `Análise do ${n}`,
  ja: (n) => `${n} レビュー`,
  zh: (n) => `${n} 介绍`,
  ar: (n) => `مراجعة ${n}`,
  ko: (n) => `${n} 리뷰`,
}

export interface InboundLinks {
  heading: string
  items: { href: string; label: string }[]
}

/** Links from this page to newer reviews in the same category. Undefined when the page has none. */
export function getInboundLinks(slug: string, lang: Language): InboundLinks | undefined {
  const list = (data as Record<string, { h: string; n: string }[]>)[slug]
  if (!list?.length) return undefined
  const prefix = lang === 'en' ? '' : `/${lang}`
  return { heading: HEADING[lang], items: list.map((l) => ({ href: prefix + l.h, label: ANCHOR[lang](l.n) })) }
}
