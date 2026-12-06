// Device routing (order 2026-12-06, pilot). THREE tables:
//  1. DEVICES      what we write about: one row per device (name, topic picture key, search term, category offer).
//  2. SHOPS        brand sites (below, brand rows) and the country shops that already exist in the routing table (data.generated.ts, per category offer).
//  3. DEVICE_SHOPS the match: for ONE device, which shop link to use. Order of choice (owner 2026-12-06): contract shop (tagged row) first,
//                  then the brand's own site, then the visitor country's shop for the device's category with the device name as search term.
// The data lives in Heisenberg OS (migration 042, screen 13.8 Devices). Brand links: never add a path that was not seen in use or opened by a person.
import { DEVICE_DATA } from './devices.generated'
import { COUNTRY_LANG, LANG_COUNTRY, resolveDestination } from './resolve'
import type { Resolved, RoutingLang } from './types'

export interface Device { key: string; name: string; brand: string; topic: string; offer: string; query: string; /** search words per language of the shop's country ("default | de: x" in Heisenberg OS) */ queries: Partial<Record<string, string>>; /** other names a page uses for the same device */ aliases: string[] }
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

export interface DeviceData {
  devices: { key: string; name: string; brand: string; topic: string; offer: string; query: string; aliases: string; status: 'draft' | 'confirmed' }[]
  shops: { device: string; kind: 'brand' | 'contract'; country: string | null; lang: RoutingLang | null; url: string; tag: string | null; source: string; status: 'draft' | 'confirmed' }[]
}

// The data is NOT kept here: it comes from Heisenberg OS (13.8, Devices) through devices.generated.ts (export_routing.py).
/** "34 inch ultrawide monitor | de: 34 Zoll Ultrawide Monitor" -> default + per-language words */
const splitQuery = (raw: string): { query: string; queries: Partial<Record<string, string>> } => {
  const [first, ...rest] = raw.split('|')
  const queries: Partial<Record<string, string>> = {}
  for (const part of rest) { const m = /^\s*([a-z]{2})\s*:\s*(.+?)\s*$/.exec(part); if (m) queries[m[1]] = m[2] }
  return { query: first.trim(), queries }
}
export const DEVICES: readonly Device[] = DEVICE_DATA.devices.map(({ key, name, brand, topic, offer, query, aliases }) => ({ key, name, brand, topic, offer, ...splitQuery(query), aliases: aliases.split(',').map((a) => a.trim()).filter(Boolean) }))
export const DEVICE_SHOPS: readonly DeviceShopRow[] = DEVICE_DATA.shops.map(({ device, kind, country, lang, url, tag, source }) => ({ device, kind, country, lang, url, tag, source }))

export const deviceByKey = (key: string): Device | undefined => DEVICES.find((d) => d.key === key)

export type DeviceStep = 'contract' | 'brand' | 'country-shop'
export interface ResolvedDevice { destination: string; step: DeviceStep; hasTag: boolean; device: Device; resolved: Resolved | null }

/** Contract shop (with a tag) -> brand site -> country shop of the category with the device name as search term. Never empty for a known device. */
export function resolveDevice(deviceKey: string, countryCode: string | null, pageLang: string, rows: readonly DeviceShopRow[] = DEVICE_SHOPS): ResolvedDevice | null {
  const device = deviceByKey(deviceKey)
  if (!device) return null
  // Region = the visitor's IP country (owner 2026-12-06). The page language only stands in when the country is unknown.
  const country = (countryCode ?? '').trim().toUpperCase() || (LANG_COUNTRY[pageLang] ?? '')
  const mine = rows.filter((r) => r.device === deviceKey && (r.country === null || r.country === country))
  const pick = (kind: DeviceShopRow['kind']) => mine.filter((r) => r.kind === kind).sort((a, b) => Number(b.country !== null) - Number(a.country !== null))[0]
  const contract = mine.filter((r) => r.kind === 'contract' && r.tag).sort((a, b) => Number(b.country !== null) - Number(a.country !== null))[0]
  if (contract) return { destination: contract.url, step: 'contract', hasTag: true, device, resolved: null }
  const brand = pick('brand')
  if (brand) return { destination: brand.url, step: 'brand', hasTag: false, device, resolved: null }
  // the shop's country decides the language of the search words (a German shop gets German words)
  const shopLang = COUNTRY_LANG[country]
  const res = resolveDestination(device.offer, countryCode, pageLang, undefined, (shopLang && device.queries[shopLang]) || device.query)
  return { destination: res.destination, step: 'country-shop', hasTag: res.hasTag, device, resolved: res }
}
