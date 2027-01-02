// Spec format for a "best X" list page. The generator (gen-list.ts) turns one spec into a 9-locale article file.
// Text may contain tokens: {app:slug} = linked app name from the tool record, {N} = number of apps in the page's "all apps" table.
// Internal links are written without a language prefix ([text](/power-local-llm/x)); the generator adds /de, /fr, … per locale.
import type { ListRoundupFilter } from '../../src/lib/power-local-llm/list-roundups'
export type Lang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

export interface PickCopy { slug: string; role: string; bestFor: string; why: string; skip: string }

export interface ListLabels {
  facts: string; price: string; platforms: string; licence: string; runs: string; lastUpdate: string; notDated: string
  readReview: string; selfHosted: string; quietWarning: string; colApp: string; colBestFor: string
}

export interface ListCopy {
  title: string; seoTitle: string; metaDescription: string; twitterDescription: string; intro: string
  audience: string; readTime: string; primaryTerm: string; targetKeywords: string[]
  leadAnswerBlock: string
  quickAnswer: { question: string; answer: string; bullets: string[] }
  tldr: { title: string; one: string; plain: string; items: string[] }
  which: { title: string; text: string; items: string[] }
  picks: PickCopy[]
  table: { title: string; text: string }
  how: { title: string; items: string[] }
  all: { title: string; text: string }
  method: { title: string; content: string[] }
  mistakes: { title: string; items: string[] }
  faq: { title: string; faqs: Array<{ q: string; a: string }> }
  sources: { title: string; items: string[] }
  related: { title: string; items: string[] }
  breadcrumbHome: string
  aboutTerms: string[]
  labels: ListLabels
}

export interface ListSpec {
  slug: string            // URL slug, e.g. best-offline-speech-to-text-apps
  theme: string           // existing theme enum value (never translated)
  publishDate: string
  nextRefreshDue: string
  hero?: boolean          // localized title pictures /images/<slug>-hero-<lang>.webp (render them before the build)
  parentSlug?: string     // URL slug of the parent list (sub-lists only)
  roundup: ListRoundupFilter // which reviewed apps fill the all-apps table: category tags, optional platform, include/exclude overrides
  guideSlug: string       // existing "...-compared" guide this list links to; the page is registered in the same hub list, right after it
  copy: Record<Lang, ListCopy>
}
