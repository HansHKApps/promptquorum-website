import { metadata, articleLastmod, type Page } from '../sitemap-shared'
import { POWER_LLM_SLUG_TO_KEY } from '@/lib/power-local-llm/slugs'

// Combined STATIC_PAGES + FRAMEWORK_PAGES: both small and static, sharing one child sitemap.
export const PAGES: Page[] = [
  { path: '', priority: 1.0, changefreq: 'weekly', lastmod: '2026-03-16' },
  { path: '/pq-apps', priority: 0.9, changefreq: 'weekly', lastmod: '2026-09-20' },
  { path: '/directory', priority: 0.9, changefreq: 'weekly', lastmod: articleLastmod(metadata['power-local-llm'], POWER_LLM_SLUG_TO_KEY['local-llm-software-directory'], '2026-09-20') },
  { path: '/askhans', priority: 0.7, changefreq: 'weekly', lastmod: '2026-11-08' },
  { path: '/mcp-stats', priority: 0.7, changefreq: 'weekly', lastmod: '2026-11-08' },
  { path: '/about', priority: 0.5, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/about/state-of-local-ai', priority: 0.7, changefreq: 'monthly', lastmod: '2026-10-25' },
  { path: '/about/state-of-local-ai/2026-q4', priority: 0.8, changefreq: 'monthly', lastmod: '2026-10-25' },
  { path: '/security', priority: 0.4, changefreq: 'monthly', lastmod: '2026-10-19' },
  { path: '/partners', priority: 0.4, changefreq: 'monthly', lastmod: '2026-11-14' },
  { path: '/privacy', priority: 0.3, changefreq: 'monthly', lastmod: '2026-10-18' },
  { path: '/feedback/rules', priority: 0.3, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/terms', priority: 0.3, changefreq: 'monthly', lastmod: '2026-11-19' },
  { path: '/frameworks', priority: 0.8, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/co-star', priority: 0.8, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/craft', priority: 0.8, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/risen', priority: 0.8, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/trace', priority: 0.8, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/ape', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/specs', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/rtf', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/google-prompt', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-16' },
  { path: '/frameworks/single-prompt-line', priority: 0.6, changefreq: 'monthly', lastmod: '2026-03-16' },
]
