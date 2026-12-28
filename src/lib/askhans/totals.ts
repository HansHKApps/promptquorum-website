// Ask Hans — aggregated usage totals (server only). Anonymous counters: no visitor ID, no text, no IP.
// Since 2026-11-07 (owner decision) they count only visitors who said "Yes" to the statistics.
//
//   askhans:total        hash  { requests, answers, opens, since }   lifetime
//   askhans:day:<date>   hash  same field names, per UTC day (shared with the consent-based counters)

import { unstable_cache } from 'next/cache'
import { redis } from '@/lib/redis'
import { keepLastGood } from '@/lib/lastGood'

const TOTAL_KEY = 'askhans:total'
const DAY_TTL_S = 90 * 86_400

export type TotalField = 'requests' | 'answers' | 'opens'

/** Power Mode: one finished report. All visitors, no ID: lifetime + per-day total and a per-process day counter. */
export async function bumpPower(processId: string, tools: string[] = []): Promise<void> {
  try {
    const day = new Date().toISOString().slice(0, 10)
    const dayKey = `askhans:day:${day}`
    const pipe = redis.pipeline()
    pipe.hincrby(TOTAL_KEY, 'power', 1)
    pipe.hsetnx(TOTAL_KEY, 'since', day)
    pipe.hincrby(dayKey, 'total_power', 1)
    pipe.hincrby(dayKey, `power:${processId}`, 1)
    // MCP tools the report used (allowlisted names only) feed the same "Tools" table as chat answers.
    for (const t of tools.slice(0, 10)) if (/^[a-z_]{3,40}$/.test(t)) pipe.hincrby(dayKey, `tool:${t}`, 1)
    pipe.expire(dayKey, DAY_TTL_S)
    await pipe.exec()
  } catch (err) {
    console.error('[askhans] power totals failed', err instanceof Error ? err.message : err)
  }
}

export async function bumpTotals(field: TotalField): Promise<void> {
  try {
    const now = new Date()
    const day = now.toISOString().slice(0, 10)
    const dayKey = `askhans:day:${day}`
    const pipe = redis.pipeline()
    pipe.hincrby(TOTAL_KEY, field, 1)
    pipe.hsetnx(TOTAL_KEY, 'since', day)
    pipe.hincrby(dayKey, `total_${field}`, 1)
    pipe.expire(dayKey, DAY_TTL_S)
    await pipe.exec()
  } catch (err) {
    console.error('[askhans] totals failed', err instanceof Error ? err.message : err)
  }
}

export interface AskHansTotals {
  requests: number
  answers: number
  opens: number
  /** Power Mode reports finished */
  power: number
  /** ISO date (UTC) the counters started, or null if nothing was counted yet */
  since: string | null
}

async function readAskHansTotals(): Promise<AskHansTotals> {
  const h = (await redis.hgetall<Record<string, string | number>>(TOTAL_KEY)) ?? {}
  const n = (k: string) => Number(h[k] ?? 0) || 0
  return { requests: n('requests'), answers: n('answers'), opens: n('opens'), power: n('power'), since: typeof h.since === 'string' ? h.since : null }
}

/** Empty value for keepLastGood: only `answers` has a committed floor. */
const emptyAskHansTotals = (floor: Record<string, number | string | null> | undefined): AskHansTotals => ({
  requests: 0,
  answers: Number(floor?.answers ?? 0),
  opens: 0,
  power: 0,
  since: null,
})

/** Never shows a failed read as zero: on a Redis error it returns the last good totals (see lastGood.ts). */
// Shared 5-minute server cache for /askhans and its API: every view used to cost Redis a read (quota exhausted 2026-11-22). A throw is never cached.
const readAskHansTotalsCached = unstable_cache(readAskHansTotals, ['askhans-totals'], { revalidate: 300, tags: ['askhans-usage'] })
export const getAskHansTotals = (): Promise<AskHansTotals> => keepLastGood('askhans:totals', readAskHansTotalsCached, emptyAskHansTotals)

/**
 * Same totals, refreshed once a day. For the statically rendered homepage (9 locales): the lowest `revalidate` among the
 * caches a page reads becomes that page's ISR interval, so the 5-minute cache above made `/` and every locale home
 * regenerate every 5 minutes. The homepage tile also refreshes in the browser from /api/askhans/totals (5-minute cache above),
 * so the server-rendered number is only the starting value. Own cache key, same tag, so `revalidateTag('askhans-usage')` clears both.
 */
const readAskHansTotalsDailyCached = unstable_cache(readAskHansTotals, ['askhans-totals-daily'], { revalidate: 86400, tags: ['askhans-usage'] })
export const getAskHansTotalsDaily = (): Promise<AskHansTotals> => keepLastGood('askhans:totals', readAskHansTotalsDailyCached, emptyAskHansTotals)
