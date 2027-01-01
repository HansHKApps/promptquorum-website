import { getToolActivity } from '@/components/local-ai-directory/staleness'
import type { ToolRecord } from '@/lib/power-local-llm/apps/types'

/**
 * Whether a directory app may be offered as a replacement. Evaluated at read time, so an app drops out of every
 * list once it goes stale (no upstream update for more than 3 months) and returns with its next verified update.
 * No date on record counts as unknown, not stale.
 */
export function isRecommendable(tool: ToolRecord, now: number = Date.now()): boolean {
  if (tool.upstreamStatus || tool.status === 'planned' || tool.locality === 'cloud') return false
  const activity = getToolActivity(tool, now)
  return activity === 'active' || activity === 'unknown'
}
