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
