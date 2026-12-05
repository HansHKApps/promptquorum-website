import { routing_live_untagged_external } from './config'
import { resolveDestination } from './resolve'
import type { Resolved } from './types'

export type ClickSource = 'picture' | 'link_card' | 'banner'
export const CLICK_SOURCES: readonly ClickSource[] = ['picture', 'link_card', 'banner']

/** Internal fallback paths only: one leading slash, no scheme, no protocol-relative or backslash tricks. */
export function safeInternalPath(p: string | null | undefined): string | null {
  if (!p || p.length > 300 || !/^\/[^/\\]?/.test(p) || p.startsWith('//') || /[\\\r\n]/.test(p)) return null
  return p
}

export interface RouteDecision {
  kind: 'external' | 'internal'
  /** absolute URL for external, path for internal */
  target: string
  resolved: Resolved
  /** why an intended external destination was not used live */
  reason: 'live' | 'ask_hans_untagged_internal'
}

/**
 * The one decision shared by /go (redirect) and /api/go-meta (event properties), so the label, the event and the redirect never disagree.
 * Ask Hans (picture, link_card): an untagged external destination resolves to the internal page unless routing_live_untagged_external is on.
 * Banners (order 2026-12-05): the same rule. Banners only go through /go once the banner routing switch is on (config.ts).
 */
export function decideRoute(opts: { offer: string; country: string | null; lang: string; src: ClickSource; internal: string | null; allowUntagged?: boolean; query?: string | null }): RouteDecision {
  const resolved = resolveDestination(opts.offer, opts.country, opts.lang, undefined, opts.query ?? null)
  // Owner 2026-12-05: banners are information links without a contract, so they open the country's shop even without a tag (no internal fallback).
  const allow = opts.allowUntagged ?? (opts.src === 'banner' ? true : routing_live_untagged_external)
  // Owner order 2026-12-05 (section 1): banners follow the Ask Hans rule too. Only a tagged shop opens; otherwise the internal category page.
  if (!resolved.hasTag && !allow) {
    return { kind: 'internal', target: safeInternalPath(opts.internal) ?? '/', resolved, reason: 'ask_hans_untagged_internal' }
  }
  return { kind: 'external', target: resolved.destination, resolved, reason: 'live' }
}
