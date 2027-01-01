// Single server-side entry point the article routes use to turn the narrowed
// article data of a page into review-funnel props:
//   * `directoryFunnel`  — data for the two DirectoryBlocks (undefined on non-reviews)
//   * `articleData`      — competitor/comparison sections linked to the directory
//
// On a page that is not a feature app post it returns the input untouched, so
// no other page type can be affected.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { competitorToolSlugs, linkCompetitorsInArticleData } from './competitor-links'
import { buildDirectoryLink, type DirectoryLink } from './directory-link'
import { buildAppLanguageFacts, type AppLanguageFacts } from './app-language-facts'
import { getStaleBanner, type StaleBanner } from './stale-apps'
import { buildDirectoryFunnel, getReviewedTool, type DirectoryFunnelData, type ReviewCluster } from './directory-funnel'

// Guides that carry a short link to the directory (all locales). Count comes from the tile records.
const DIRECTORY_LINK_PAGES = new Set([
  'local-llms:best-cpu-only-llm',
  'local-llms:small-local-llm-models',
  'local-llms:fastest-local-llms-low-end-pcs',
  'power-local-llm:best-local-llm-apps-android',
  'power-local-llm:uncensored-local-llm-creative-writing-ethics',
])

export async function reviewPageProps<T extends Partial<Record<Language, LLMArticle>>>(
  cluster: ReviewCluster,
  urlSlug: string,
  lang: Language,
  narrowed: { articleData: T; availableLangs: string[] },
): Promise<{ articleData: T; availableLangs: string[]; directoryFunnel: DirectoryFunnelData | undefined; staleBanner: StaleBanner | undefined; directoryLink: DirectoryLink | undefined; appLanguageFacts: AppLanguageFacts | undefined }> {
  const staleBanner = await getStaleBanner(cluster === 'local-llms' ? 'local-llms' : 'power-local-llm', urlSlug, lang)
  const directoryLink = DIRECTORY_LINK_PAGES.has(`${cluster}:${urlSlug}`) ? buildDirectoryLink(lang) : undefined
  const reviewedTool = getReviewedTool(cluster, urlSlug)
  const selfSlug = reviewedTool?.slug ?? null
  const appLanguageFacts = reviewedTool ? buildAppLanguageFacts(reviewedTool, lang) : undefined
  // The block's "similar tools" come from the page's own competitor table (rendered locale block,
  // `en` as the fallback the renderers also use), so block and table cannot disagree.
  const block = narrowed.articleData[lang] ?? narrowed.articleData.en
  const directoryFunnel = buildDirectoryFunnel(cluster, urlSlug, lang, competitorToolSlugs(block, selfSlug))
  if (!directoryFunnel) return { ...narrowed, directoryFunnel: undefined, staleBanner, directoryLink, appLanguageFacts }
  return {
    articleData: linkCompetitorsInArticleData(narrowed.articleData, lang, selfSlug),
    availableLangs: narrowed.availableLangs,
    directoryFunnel,
    staleBanner,
    directoryLink,
    appLanguageFacts,
  }
}
