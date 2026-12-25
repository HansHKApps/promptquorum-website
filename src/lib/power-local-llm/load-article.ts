// Loads ONE article. The barrel (articles-barrel.ts) imports every article at once; a page rendered
// on demand that pulls it in runs out of memory on the server (500 instead of the page or a 404).
// Article pages and everything they import must use this, never the barrel.
// File name = barrel key (checked by scripts/validate-article-loaders.mjs).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { localAiApps } from './apps-barrel'
import { applyDirectoryDate, DIRECTORY_ARTICLE_KEY } from './directory-date'

export async function loadPowerArticle(key: string): Promise<Partial<Record<Language, LLMArticle>> | undefined> {
  if (!/^[a-z0-9-]+$/.test(key)) return undefined
  let data: Partial<Record<Language, LLMArticle>>
  try {
    data = (await import(`./articles/${key}.ts`)).article
  } catch (error) {
    if ((error as { code?: string }).code === 'MODULE_NOT_FOUND') return undefined
    throw error
  }
  if (key === DIRECTORY_ARTICLE_KEY) applyDirectoryDate(data, localAiApps)
  return data
}
