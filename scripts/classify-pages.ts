// Central page classifier: labels every page of the site. Reads content, never changes it.
//
//   npm run classify:pages    rewrite data/page-classification.{json,csv} and docs/PAGE_CLASSIFICATION.md
//   npm run check:page-types  warnings only: list out of date, new pages, link pages with missing warnings
//
// Owner rule (2026-11-30): a page that shows an affiliate warning is an affiliate page.
// "affiliate" says nothing about earnings: `paidLinks` is the separate flag for commission-carrying URLs.
// Correct a wrong label in data/page-classification-overrides.json, never in the generated files.

import fs from 'node:fs'
import { llmContent } from '@/lib/local-llms/articles-barrel'
import { peContent } from '@/lib/prompt-engineering/articles-barrel'
import { powerLLMContent } from '@/lib/power-local-llm/articles-barrel'
import { promptBitesContent } from '@/lib/prompt-bites/articles-barrel'
import { smartHomeContent } from '@/lib/smart-home/articles-barrel'
import { balconySolarContent } from '@/lib/balcony-solar/articles-barrel'
import { LLM_SLUG_TO_KEY } from '@/lib/local-llms/slugs'
import { PE_SLUG_TO_KEY } from '@/lib/prompt-engineering/slugs'
import { POWER_LLM_SLUG_TO_KEY } from '@/lib/power-local-llm/slugs'
import { PROMPT_BITES_SLUG_TO_KEY } from '@/lib/prompt-bites/slugs'
import { SMART_HOME_SLUG_TO_KEY } from '@/lib/smart-home/slugs'
import { BALCONY_SOLAR_SLUG_TO_KEY } from '@/lib/balcony-solar/slugs'
import { PAGES as staticPages } from '@/lib/sitemap/pages/static'
import { PAGES as blogPages } from '@/lib/sitemap/pages/blog'
import { PAGES as powerPages } from '@/lib/sitemap/pages/power-local-llm'
import { bannerPlanFor } from '@/lib/affiliate-banners/lookup'
import { hasMonetisedAffiliateLinks } from '@/lib/tracking/affiliate'
import featureReviews from '@/generated/feature-review-index.json'

type Role = 'affiliate' | 'content' | 'utility'
interface PageLabel {
  path: string
  cluster: string
  role: Role
  format: string
  size: 'bite' | 'full'
  warnings: string[] // where the affiliate warning comes from
  paidLinks: boolean
  notes: string[]
  overridden?: boolean
}

const JSON_OUT = 'data/page-classification.json'
const CSV_OUT = 'data/page-classification.csv'
const MD_OUT = 'docs/PAGE_CLASSIFICATION.md'
const OVERRIDES = 'data/page-classification-overrides.json'

const CLUSTERS: [string, Record<string, any>, Record<string, string>][] = [
  ['local-llms', llmContent, LLM_SLUG_TO_KEY],
  ['prompt-engineering', peContent, PE_SLUG_TO_KEY],
  ['power-local-llm', powerLLMContent, POWER_LLM_SLUG_TO_KEY],
  ['prompt-bites', promptBitesContent, PROMPT_BITES_SLUG_TO_KEY],
  ['smart-home', smartHomeContent, SMART_HOME_SLUG_TO_KEY],
  ['balcony-solar', balconySolarContent, BALCONY_SOLAR_SLUG_TO_KEY],
]

const reviewUrls = new Set(Object.values(featureReviews as Record<string, { url: string }>).map((r) => r.url))

const find = (node: unknown, test: (key: string, value: unknown) => boolean): boolean => {
  if (!node || typeof node !== 'object') return false
  return Object.entries(node).some(([k, v]) => test(k, v) || find(v, test))
}
const hasLinks = (b: unknown) => find(b, (k, v) => k === 'affiliateLinks' && Array.isArray(v) && v.length > 0)
const hasCompareTable = (b: unknown) => find(b, (k, v) => k === 'component' && v === 'CategoryCompareTable')

// First match wins. Slug-based, so a wrong guess is fixed with an override.
const FORMAT_RULES: [string, RegExp][] = [
  ['review', /(?<!code)-review(-|$)/],
  ['comparison', /(^|-)(vs|versus|compared|comparison|alternatives?)(-|$)/],
  ['ranking', /(^|-)(best|top|cheapest|fastest)(-|$)/],
  ['how-to', /(^|-)(how-to|setup|set-up|install|installing|step-by-step|tutorial|troubleshooting|fix)(-|$)/],
  ['reference', /(^|-)(glossary|cheatsheet|cheat-sheet|reference|checklist|specs|pricing|cost|requirements|version)(-|$)/],
  ['explainer', /(^|-)(what|why|explained|which|can|does|is)(-|$)|(^|-)how-.+-works?(-|$)/],
  ['guide', /(^|-)guide(-|$)/],
]
const formatFor = (path: string, slug: string) =>
  reviewUrls.has(path) ? 'review' : FORMAT_RULES.find(([, re]) => re.test(slug))?.[0] ?? 'article'

function articlePages(): PageLabel[] {
  const out: PageLabel[] = []
  for (const [cluster, content, slugs] of CLUSTERS) {
    for (const [slug, key] of Object.entries(slugs)) {
      const article = content[key]
      if (!article?.en) continue
      const path = slug === 'local-llm-software-directory' ? '/directory' : `/${cluster}/${slug}`
      const blocks = Object.entries(article) as [string, any][]
      const flagged = blocks.filter(([, b]) => b.affiliateDisclosure === true).map(([l]) => l)
      const linked = blocks.filter(([, b]) => hasLinks(b)).map(([l]) => l)
      const warnings: string[] = []
      // The Prompt Engineering template does not render the article warning.
      if (flagged.length && cluster !== 'prompt-engineering') warnings.push('article warning')
      if (hasCompareTable(article.en)) warnings.push('comparison table link notice')
      if (bannerPlanFor(path)) warnings.push('ad banner link notice')
      const notes: string[] = []
      const unwarned = linked.filter((l) => !flagged.includes(l))
      if (unwarned.length) notes.push(`product links without article warning: ${unwarned.join(' ')}`)
      else if (flagged.length && flagged.length < blocks.length) notes.push(`article warning only in: ${flagged.join(' ')}`)
      out.push({
        path,
        cluster,
        role: warnings.length || linked.length ? 'affiliate' : 'content',
        format: path === '/directory' ? 'directory' : formatFor(path, slug),
        size: cluster === 'prompt-bites' ? 'bite' : 'full',
        warnings,
        paidLinks: hasMonetisedAffiliateLinks(article),
        notes,
      })
    }
  }
  return out
}

const UTILITY = ['/privacy', '/terms', '/impressum', '/security', '/image-license', '/download', '/unsubscribed']
const HUBS = ['/blog', ...CLUSTERS.map(([c]) => `/${c}`)]
// Routes the sitemap lists above do not carry.
const EXTRA_ROUTES = [
  '/impressum', '/security', '/image-license', '/download', '/unsubscribed', '/faq', '/features', '/how-it-works',
  '/compare', '/academy', '/askhans', '/tools/what-can-i-run', '/tools/can-i-run-this', '/directory/testing-standards-non-standard',
]

// Pages that are not articles.
function otherPages(known: Set<string>): PageLabel[] {
  const paths = [...staticPages, ...blogPages, ...powerPages].map((p) => p.path || '/').concat(EXTRA_ROUTES, HUBS)
  return [...new Set(paths)].filter((p) => !known.has(p)).map((path) => {
    const format =
      UTILITY.includes(path) ? 'utility'
      : path === '/' ? 'home'
      : HUBS.includes(path) ? 'hub'
      : path.startsWith('/blog/') ? 'blog-post'
      : path.startsWith('/frameworks') ? 'reference'
      : /^\/(tools\/|academy$|askhans$|compare$)/.test(path) ? 'tool'
      : path.endsWith('-hands-on-test') ? 'hands-on-test'
      : 'site-page'
    const warnings = bannerPlanFor(path) ? ['ad banner link notice'] : []
    const role: Role = warnings.length ? 'affiliate' : format === 'utility' ? 'utility' : 'content'
    return { path, cluster: 'other', role, format, size: 'full' as const, warnings, paidLinks: false, notes: [] }
  })
}

function build(): PageLabel[] {
  const articles = articlePages()
  const pages = articles.concat(otherPages(new Set(articles.map((p) => p.path))))
  const overrides: Record<string, Partial<Pick<PageLabel, 'role' | 'format'>>> = fs.existsSync(OVERRIDES)
    ? JSON.parse(fs.readFileSync(OVERRIDES, 'utf8')).pages ?? {}
    : {}
  for (const [path, fix] of Object.entries(overrides)) {
    const page = pages.find((p) => p.path === path)
    if (!page) console.warn(`override for unknown page: ${path}`)
    else Object.assign(page, fix, { overridden: true })
  }
  return pages.sort((a, b) => a.path.localeCompare(b.path))
}

function summary(pages: PageLabel[]): string {
  const count = (list: PageLabel[], role: Role) => list.filter((p) => p.role === role).length
  const table = (head: string, rowKey: (p: PageLabel) => string) => {
    const rows = [...new Set(pages.map(rowKey))].sort()
    return [
      `| ${head} | Affiliate | Content | Utility | Total |`,
      '|---|---|---|---|---|',
      ...rows.map((r) => {
        const l = pages.filter((p) => rowKey(p) === r)
        return `| ${r} | ${count(l, 'affiliate')} | ${count(l, 'content')} | ${count(l, 'utility')} | ${l.length} |`
      }),
      `| **All** | **${count(pages, 'affiliate')}** | **${count(pages, 'content')}** | **${count(pages, 'utility')}** | **${pages.length}** |`,
    ].join('\n')
  }
  const problems = pages.filter((p) => p.notes.length).map((p) => `- ${p.path}: ${p.notes.join('; ')}`)
  return `# Page classification

Generated by \`npm run classify:pages\`. Do not edit; correct a label in \`${OVERRIDES}\`.
Full list: \`${CSV_OUT}\`. One label per page, covering all its languages.

- **role**: \`affiliate\` = the page shows an affiliate warning or has product links (owner rule). \`utility\` = legal and service pages. \`content\` = all others. \`affiliate\` does not mean the page earns money; \`paidLinks\` records that.
- **format**: article formats are guessed from the app review index and the URL; \`article\` means a general article that matched no narrower rule.
- **size**: \`bite\` = Prompt Bites.

## By section

${table('Section', (p) => p.cluster)}

## By format

${table('Format', (p) => p.format)}

Pages with commission-carrying links: ${pages.filter((p) => p.paidLinks).length}

## Warning problems

${problems.join('\n') || '- none'}
`
}

const csv = (pages: PageLabel[]) =>
  ['path,cluster,role,format,size,warnings,paid_links,notes,overridden']
    .concat(
      pages.map((p) =>
        [p.path, p.cluster, p.role, p.format, p.size, p.warnings.join('; '), p.paidLinks, p.notes.join('; '), !!p.overridden]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(','),
      ),
    )
    .join('\n') + '\n'

const pages = build()
const json = JSON.stringify({ pages }, null, 2) + '\n'

if (process.argv.includes('--check')) {
  const current = fs.existsSync(JSON_OUT) ? fs.readFileSync(JSON_OUT, 'utf8') : ''
  if (current !== json) console.warn('WARN page list is out of date: run npm run classify:pages')
  const listed = new Set<string>(current ? JSON.parse(current).pages.map((p: PageLabel) => p.path) : [])
  for (const p of pages.filter((p) => !listed.has(p.path))) console.warn(`WARN new page, confirm its labels: ${p.path} (${p.role}, ${p.format})`)
  for (const p of pages.filter((p) => p.notes.length)) console.warn(`WARN ${p.path}: ${p.notes.join('; ')}`)
  console.log(`${pages.length} pages checked (warnings only)`)
} else {
  fs.writeFileSync(JSON_OUT, json)
  fs.writeFileSync(CSV_OUT, csv(pages))
  fs.writeFileSync(MD_OUT, summary(pages))
  console.log(summary(pages))
}
