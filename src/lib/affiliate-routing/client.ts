'use client'
// Client side of the country routing: a link that goes through /go, plus the facts the Umami event needs (derived country code only).
// ONE event per click: Ask Hans pictures count as `askhans_link_click`, banners as `aff_banner_click`; both now carry the routing
// properties. /go itself writes no event. Umami here is cookieless and not consent-gated (privacy policy: legitimate interest); blockers mean some clicks are not counted.
import { useEffect, useState } from 'react'
import type { ClickSource } from './route'

export interface RouteMeta {
  offer: string
  visitor_country: string
  route_step: 'own' | 'related' | 'language' | 'global'
  destination_host: string
  intended_host: string
  merchant: string
  program: string
  has_tag: boolean
  live: boolean
  reason: string
}

const cache = new Map<string, Promise<RouteMeta | null>>()

export function goHref(offer: string, lang: string, src: ClickSource, pathname: string, internal?: string, slot?: 'mid' | 'late'): string {
  const page = pathname.replace(/[^a-z0-9/_-]/gi, '').slice(0, 120)
  const p = new URLSearchParams({ lang, page, src })
  if (internal) p.set('internal', internal)
  if (slot) p.set('slot', slot)
  return `/go/${encodeURIComponent(offer)}?${p.toString()}`
}

export function fetchRouteMeta(offer: string, lang: string, src: ClickSource, internal?: string): Promise<RouteMeta | null> {
  const key = `${offer}|${lang}|${src}|${internal ?? ''}`
  let hit = cache.get(key)
  if (!hit) {
    const p = new URLSearchParams({ offer, lang, src })
    if (internal) p.set('internal', internal)
    hit = fetch(`/api/go-meta?${p.toString()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? (r.json() as Promise<RouteMeta>) : null))
      .catch(() => null)
    cache.set(key, hit)
  }
  return hit
}

/** Loads the routing facts once per offer and page view. null until loaded (a click before that carries route_step "pending"). */
export function useRouteMeta(offer: string | undefined, lang: string, src: ClickSource, internal?: string, enabled = true): RouteMeta | null {
  const [meta, setMeta] = useState<RouteMeta | null>(null)
  useEffect(() => {
    if (!offer || !enabled) return
    let live = true
    fetchRouteMeta(offer, lang, src, internal).then((m) => { if (live) setMeta(m) })
    return () => { live = false }
  }, [offer, lang, src, internal, enabled])
  return meta
}

let country: Promise<string> | null = null

/** Visitor country code from the Vercel header (/api/go-meta?country=1), 'unknown' when absent. ONE request per page load, shared by all buttons. */
export function useVisitorCountry(enabled = true): string | null {
  const [value, setValue] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) return
    let live = true
    country ??= fetch('/api/go-meta?country=1', { cache: 'no-store' })
      .then((r) => (r.ok ? (r.json() as Promise<{ visitor_country: string }>) : Promise.reject(new Error(String(r.status)))))
      .then((j) => j.visitor_country)
    country.then((c) => { if (live) setValue(c) }).catch(() => { country = null })
    return () => { live = false }
  }, [enabled])
  return value
}

/** Properties added to the existing click events. Counting rule: only has_tag = true is an affiliate click. */
/** ONE property that holds the whole combination, so Umami can count it with a single event-data/values request:
 *  country|offer|route_step|destination_host|tag|notag. Umami cannot return several properties together. */
export function comboOf(p: Record<string, unknown>): string {
  return [p.visitor_country ?? '-', p.offer ?? '-', p.route_step ?? 'fixed', p.destination_host ?? p.vendor_domain ?? '-', p.has_tag === true ? 'tag' : 'notag'].join('|')
}

export function routeProps(meta: RouteMeta | null, offer: string): Record<string, string | boolean> {
  return {
    offer,
    visitor_country: meta?.visitor_country ?? 'unknown',
    route_step: meta?.route_step ?? 'pending',
    intended_host: meta?.intended_host ?? 'unknown',
    ...(meta ? { destination_host: meta.destination_host, program: meta.program, has_tag: meta.has_tag } : {}),
  }
}
