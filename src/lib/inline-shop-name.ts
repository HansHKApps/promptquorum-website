import type { ResolvedDevice } from '@/lib/affiliate-routing/devices'

const flat = (s: string) => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '')
export const hostOf = (url: string): string => {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}
/**
 * Shop name for a device link, never a name the link does not lead to: a country shop uses the routing table's merchant name;
 * a maker's own site uses the brand only when the host contains it, else the host itself (e.g. itead.cc).
 */
export function deviceShopName(r: ResolvedDevice): string {
  if (r.resolved) return r.resolved.merchant
  const host = hostOf(r.destination)
  return flat(host).includes(flat(r.device.brand)) ? r.device.brand : host
}
