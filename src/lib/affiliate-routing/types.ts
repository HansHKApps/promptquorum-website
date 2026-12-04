// Country (IP) routing for affiliate offers (order 2026-12-04). Data comes from Heisenberg OS (migration 037) via data.generated.ts.
export type RouteStep = 'own' | 'related' | 'language' | 'global'
export type RoutingLang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

export interface MatrixRow {
  offer: string
  country: string
  lang: RoutingLang | null
  merchant: string
  tpl: string
  provider: string
  status: 'draft' | 'confirmed'
  match: number | null
  /** The partner's own tag, only when the provider is approved/applied with a tag; null today for every row. */
  tag: string | null
}
export interface GlobalRow { offer: string; merchant: string; tpl: string; provider: string; status: 'draft' | 'confirmed'; match: number | null; tag: string | null }
export interface FallbackRow { country: string; position: number; fallback: string; sameLanguageOnly: boolean }
export interface RoutingData { offers: string[]; query: Record<string, string>; matrix: MatrixRow[]; global: GlobalRow[]; fallback: FallbackRow[] }

export interface Resolved {
  destination: string
  step: RouteStep
  /** true only when the partner's own tag is in the URL. Untagged and internal clicks are never affiliate clicks. */
  hasTag: boolean
  /** provider name, or 'none' */
  program: string
  merchant: string
  host: string
  /** the country the decision was made for (derived code, never the IP), 'unknown' when absent */
  country: string
}
