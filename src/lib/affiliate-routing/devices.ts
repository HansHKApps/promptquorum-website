// Device routing (order 2026-12-06, pilot). THREE tables:
//  1. DEVICES      what we write about: one row per device (name, topic picture key, search term, category offer).
//  2. SHOPS        brand sites (below, brand rows) and the country shops that already exist in the routing table (data.generated.ts, per category offer).
//  3. DEVICE_SHOPS the match: for ONE device, which shop link to use. Order of choice (owner 2026-12-06): contract shop (tagged row) first,
//                  then the brand's own site, then the visitor country's shop for the device's category with the device name as search term.
// Brand rows below are the product URLs the site already used in its articles. Never add a path that was not seen in use or opened by a person.
import { resolveDestination } from './resolve'
import type { Resolved, RoutingLang } from './types'

export interface Device { key: string; name: string; brand: string; topic: string; offer: string; query: string }
export interface DeviceShopRow {
  device: string
  /** 'brand' = the maker's own site; 'contract' = a shop where we have a contract (needs a tag; none yet) */
  kind: 'brand' | 'contract'
  /** null = every country */
  country: string | null
  /** null = every page language */
  lang: RoutingLang | null
  url: string
  /** the partner tag, only for contract rows. Empty today. */
  tag: string | null
  /** where the URL came from, so nobody has to guess */
  source: string
}

export const DEVICES: readonly Device[] = [
  { key: 'beelink-ser8', name: 'SER8', brand: 'Beelink', topic: 'mini-pcs', offer: 'mini-pc', query: 'Beelink SER8' },
  { key: 'beelink-eq14', name: 'EQ14', brand: 'Beelink', topic: 'mini-pcs', offer: 'mini-pc', query: 'Beelink EQ14' },
  { key: 'gmktec-g3-plus', name: 'G3 Plus', brand: 'GMKtec', topic: 'mini-pcs', offer: 'mini-pc', query: 'GMKtec G3 Plus' },
  { key: 'minisforum-um890-pro', name: 'UM890 Pro', brand: 'Minisforum', topic: 'mini-pcs', offer: 'mini-pc', query: 'Minisforum UM890 Pro' },
  { key: 'geekom-a9-max', name: 'A9 Max', brand: 'GEEKOM', topic: 'mini-pcs', offer: 'mini-pc', query: 'GEEKOM A9 Max' },
]

const SRC = 'product URL used in src/lib/smart-home/articles/best-mini-pc-home-assistant-local-ai.ts (2026-12-06)'
export const DEVICE_SHOPS: readonly DeviceShopRow[] = [
  { device: 'beelink-ser8', kind: 'brand', country: null, lang: null, url: 'https://www.bee-link.com/products/beelink-ser8-8845hs', tag: null, source: SRC },
  { device: 'beelink-eq14', kind: 'brand', country: null, lang: null, url: 'https://www.bee-link.com/products/beelink-eq14-n150', tag: null, source: SRC },
  { device: 'gmktec-g3-plus', kind: 'brand', country: null, lang: null, url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', tag: null, source: SRC },
  { device: 'minisforum-um890-pro', kind: 'brand', country: null, lang: null, url: 'https://www.minisforum.com/products/minisforum-um890-pro', tag: null, source: SRC },
  { device: 'geekom-a9-max', kind: 'brand', country: null, lang: null, url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', tag: null, source: SRC },
]

export const deviceByKey = (key: string): Device | undefined => DEVICES.find((d) => d.key === key)

export type DeviceStep = 'contract' | 'brand' | 'country-shop'
export interface ResolvedDevice { destination: string; step: DeviceStep; hasTag: boolean; device: Device; resolved: Resolved | null }

/** Contract shop (with a tag) -> brand site -> country shop of the category with the device name as search term. Never empty for a known device. */
export function resolveDevice(deviceKey: string, countryCode: string | null, pageLang: string, rows: readonly DeviceShopRow[] = DEVICE_SHOPS): ResolvedDevice | null {
  const device = deviceByKey(deviceKey)
  if (!device) return null
  const country = (countryCode ?? '').trim().toUpperCase()
  const mine = rows.filter((r) => r.device === deviceKey && (r.country === null || r.country === country) && (r.lang === null || r.lang === pageLang))
  const pick = (kind: DeviceShopRow['kind']) => mine.filter((r) => r.kind === kind).sort((a, b) => Number(b.country !== null) - Number(a.country !== null) || Number(b.lang !== null) - Number(a.lang !== null))[0]
  const contract = mine.filter((r) => r.kind === 'contract' && r.tag).sort((a, b) => Number(b.country !== null) - Number(a.country !== null))[0]
  if (contract) return { destination: contract.url, step: 'contract', hasTag: true, device, resolved: null }
  const brand = pick('brand')
  if (brand) return { destination: brand.url, step: 'brand', hasTag: false, device, resolved: null }
  const res = resolveDestination(device.offer, countryCode, pageLang, undefined, device.query)
  return { destination: res.destination, step: 'country-shop', hasTag: res.hasTag, device, resolved: res }
}
