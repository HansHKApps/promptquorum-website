// Titles and dates of every Power Local LLM article, for pages that list many of them (the two hubs).
// They must not import the barrel: that packs all article bodies into their server functions, and into the
// article pages and /directory, which share the same module (over Vercel's size limit on 2026-12-25).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Language } from '@/lib/blog/blogContent'

export type PowerIndexEntry = {
  title: string
  publishDate?: string
  dateModified?: string
  /** Only whether it is empty matters: an article without sections is not written yet. */
  sections: Record<string, unknown>
}
export type PowerIndex = Record<string, Partial<Record<Language, PowerIndexEntry>>>

let cached: PowerIndex | undefined

export async function loadPowerIndex(): Promise<PowerIndex> {
  if (process.env.NODE_ENV === 'production') {
    // Written by scripts/generate-power-articles.mjs (prebuild). Keep the path spelled out (see load-article.ts).
    cached ??= JSON.parse(readFileSync(join(process.cwd(), 'generated-articles', '_index.json'), 'utf8')) as PowerIndex
    return cached
  } else {
    // Dev server: no prebuild, read the source. Removed from production bundles.
    return (await import('./articles-barrel')).powerLLMContent as PowerIndex
  }
}
