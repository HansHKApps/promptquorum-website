// Spec format for a topic GUIDE page ("<topic> apps compared": what exists and how do they differ; all apps, one table, no winner).
// The generator (gen-guide.ts) turns one spec into a 9-locale article file. Same tokens as list specs:
// {app:slug} = linked app name from the tool record, {N} = number of apps in the page's table. Internal links are written without a language prefix.
import type { ListRoundupFilter } from '../../src/lib/power-local-llm/list-roundups'
import type { Lang } from './list-spec'
export type { Lang } from './list-spec'

export interface GuideCopy {
  title: string; seoTitle: string; metaDescription: string; twitterDescription: string; intro: string
  audience: string; readTime: string; primaryTerm: string; targetKeywords: string[]
  leadAnswerBlock: string
  quickAnswer: { question: string; answer: string; bullets: string[] }
  tldr: { title: string; one: string; plain: string; items: string[] }
  kinds: { title: string; text: string; items: string[] }     // the kinds of apps that exist, one item per kind, example apps as {app:slug}
  differ: { title: string; items: string[] }                  // the ways they differ (where it runs, interface, licence, price model, platform, integrations), from records / maker pages
  table: { title: string; text: string }                      // the all-apps table (filled from the records)
  read: { title: string; items: string[] }                    // how to read the table columns
  limits: { title: string; items: string[] }                  // what this guide cannot tell you (no ranking, no tests, records not tests)
  method: { title: string; content: string[] }
  faq: { title: string; faqs: Array<{ q: string; a: string }> }
  sources: { title: string; items: string[] }
  related: { title: string; items: string[] }                 // must link: the matching "Best ..." list, its sub-lists, the directory, the umbrella guide
  breadcrumbHome: string
  aboutTerms: string[]
}

export interface GuideSpec {
  slug: string            // URL slug, e.g. local-ai-agents-compared
  theme: string           // existing theme enum value (never translated)
  publishDate: string
  nextRefreshDue: string
  listSlug?: string       // the matching "Best ..." list page this guide links to (and which links back); omit when the topic has no list page
  roundup: ListRoundupFilter // which reviewed apps fill the table: category tags + `columns: ['interfaces']`
  guideSlug: string       // the existing umbrella guide the page is placed after in the hub list
  copy: Record<Lang, GuideCopy>
}
