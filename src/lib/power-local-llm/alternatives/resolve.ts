import type { ToolRecord } from '@/lib/power-local-llm/apps/types'
import { isRecommendable } from './eligibility'
import { LIST_RULES } from './rules'
import type { CloudApp, Localized, MatchTier } from './types'

export interface ResolvedMatch {
  tool: ToolRecord
  /** null = included by the list rule, not compared by hand. */
  tier: MatchTier | null
  note?: Localized
  uncertain: boolean
}

const TIER_RANK: Record<MatchTier, number> = { closest: 0, similar: 1, partial: 2 }

/**
 * The full list for one cloud app: hand-compared matches first (closest to partial), then every other app the
 * list rule selects (fully local before hybrid, then by stars, then name). Only recommendable apps are returned.
 */
export function resolveMatches(cloudApp: CloudApp, tools: readonly ToolRecord[], now?: number): ResolvedMatch[] {
  const eligible = new Map(tools.filter((t) => isRecommendable(t, now)).map((t) => [t.slug, t]))

  const curated = cloudApp.localMatches
    .map((m, i) => ({ m, i }))
    .sort((a, b) => TIER_RANK[a.m.tier] - TIER_RANK[b.m.tier] || a.i - b.i)
    .flatMap(({ m }): ResolvedMatch[] => {
      const tool = eligible.get(m.slug)
      return tool ? [{ tool, tier: m.tier, note: m.note, uncertain: m.confidence === 'assumption' }] : []
    })

  const rule = LIST_RULES[cloudApp.id]
  if (!rule) return curated
  const listed = new Set(cloudApp.localMatches.map((m) => m.slug))
  const rest = [...eligible.values()]
    .filter((t) => !listed.has(t.slug) && !rule.exclude?.includes(t.slug) && (rule.include?.includes(t.slug) || rule.match?.(t)))
    .sort(
      (a, b) =>
        Number(a.locality !== 'local') - Number(b.locality !== 'local') ||
        (b.stars ?? 0) - (a.stars ?? 0) ||
        a.name.localeCompare(b.name),
    )
    .map((tool): ResolvedMatch => ({ tool, tier: null, uncertain: rule.uncertain === true }))

  return [...curated, ...rest]
}
