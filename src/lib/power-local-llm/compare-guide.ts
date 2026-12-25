import type { CategorySubKey } from './apps/categories'
import { COMPARE_SEGMENTS, CATEGORY_COMPARE_ARTICLE } from './apps/compare-schema'
import { POWER_LLM_PUBLISHED_SLUGS } from './published'
import { compareStrings, groupLabel } from './compare-i18n'
import type { CategoryGroupKey } from './apps/categories'

/**
 * The published category comparison guide a tool belongs to (by any of its categories), or null when
 * its category has no guide yet or the guide is not public. Pure data, safe to import in client
 * components (the directory cards/drawer).
 */
export function guideForCategories(categories: CategorySubKey[], lang: string, toolSlug?: string): { slug: string; label: string } | null {
  // A topic page that lists this tool by name wins over the broader group guide.
  for (const segments of Object.values(COMPARE_SEGMENTS)) {
    const own = segments.find((seg) => seg.article && toolSlug && seg.tools?.includes(toolSlug))
    if (own?.article && POWER_LLM_PUBLISHED_SLUGS.has(own.article)) {
      return { slug: own.article, label: own.labelKey ? compareStrings(lang)[own.labelKey] : own.label }
    }
  }
  for (const group of Object.keys(COMPARE_SEGMENTS) as CategoryGroupKey[]) {
    const slug = CATEGORY_COMPARE_ARTICLE[group]
    if (!slug || !POWER_LLM_PUBLISHED_SLUGS.has(slug)) continue
    if (COMPARE_SEGMENTS[group].some((seg) => !seg.article && seg.subs.some((c) => categories.includes(c)))) {
      return { slug, label: groupLabel(group, lang) }
    }
  }
  return null
}
