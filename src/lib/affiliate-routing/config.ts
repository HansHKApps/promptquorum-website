/**
 * Decision for Hans (default false, do NOT switch without his OK): in Ask Hans an UNTAGGED external destination is never a live link
 * (owner order "Ask Hans links = affiliate links only", 2026-12-04, item 17); /go sends such clicks to the category's internal page.
 * The matrix, the sheet and the resolver still show the intended destination. true = Ask Hans may open untagged shops.
 */
export const routing_live_untagged_external = false

/**
 * Banners: false = banners keep today's fixed shops (the phase 2 pilot stays untouched). true = the primary banner button goes through
 * /go and its label shows the resolved shop. Left false on purpose: switching it changes what the experiment treats. Hans decides.
 */
export const AFF_ROUTING_BANNER_ENABLED = false

/**
 * Date switch (order 2026-12-05): first FULL Berlin day (YYYY-MM-DD) on which banners route through /go. null = no date set = off.
 * Set by Hans 2026-12-05: routing starts today. Before it banners keep fixed shops; from it the primary button goes through /go.
 * Every banner event carries `routing_on` (true/false) so Heisenberg OS 13.4 reads before and after as separate periods.
 * AFF_ROUTING_BANNER_ENABLED = true still forces it on everywhere (test only).
 */
export const AFF_ROUTING_BANNER_START: string | null = '2026-12-05'

export function bannerRoutingOn(now: Date = new Date()): boolean {
  if (AFF_ROUTING_BANNER_ENABLED) return true
  if (!AFF_ROUTING_BANNER_START) return false
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  return day >= AFF_ROUTING_BANNER_START
}
