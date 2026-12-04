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
 * Banners keep untagged external destinations (as today).
 */
export function decideRoute(opts: { offer: string; country: string | null; lang: string; src: ClickSource; internal: string | null; allowUntagged?: boolean }): RouteDecision {
  const resolved = resolveDestination(opts.offer, opts.country, opts.lang)
  const allow = opts.allowUntagged ?? routing_live_untagged_external
  const askHans = opts.src !== 'banner'
  if (askHans && !resolved.hasTag && !allow) {
    return { kind: 'internal', target: safeInternalPath(opts.internal) ?? '/', resolved, reason: 'ask_hans_untagged_internal' }
  }
  return { kind: 'external', target: resolved.destination, resolved, reason: 'live' }
}
