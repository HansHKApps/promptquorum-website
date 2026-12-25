// Loads ONE article. The barrel (articles-barrel.ts) imports every article at once; a page rendered
// on demand that pulls it in runs out of memory on the server (500 instead of the page or a 404).
// Article pages and everything they import must use this, never the barrel.
// File name = barrel key (checked by scripts/validate-article-loaders.mjs).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync } from 'node:zlib'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { localAiApps } from './apps-barrel'
import { applyDirectoryDate, DIRECTORY_ARTICLE_KEY } from './directory-date'

export async function loadPowerArticle(key: string): Promise<Partial<Record<Language, LLMArticle>> | undefined> {
  if (!/^[a-z0-9-]+$/.test(key)) return undefined
  let data: Partial<Record<Language, LLMArticle>>
  if (process.env.NODE_ENV === 'production') {
    // Written by scripts/generate-power-articles.mjs (prebuild). Keep join(process.cwd(), 'generated-articles', …)
    // spelled out: hiding the folder behind a variable makes the file tracer pull the whole project in.
    let file: Buffer
    try {
      file = readFileSync(join(process.cwd(), 'generated-articles', `${key}.json.gz`))
    } catch (error) {
      if ((error as { code?: string }).code === 'ENOENT') return undefined
      throw error
    }
    data = JSON.parse(gunzipSync(file).toString('utf8'))
  } else {
    // Dev server: no prebuild, read the source. Removed from production bundles.
    try {
      data = (await import(`./articles/${key}.ts`)).article
    } catch (error) {
      if ((error as { code?: string }).code === 'MODULE_NOT_FOUND') return undefined
      throw error
    }
  }
  if (key === DIRECTORY_ARTICLE_KEY) applyDirectoryDate(data, localAiApps)
  return data
}
