// Routing facts for the client's Umami event: what /go will do for this visitor. Same decision function as /go.
// Returns the derived country code only. Never reads or stores the IP address.
import { NextRequest, NextResponse } from 'next/server'
import { CLICK_SOURCES, decideRoute, safeInternalPath, type ClickSource } from '@/lib/affiliate-routing/route'
import { ROUTING_DATA } from '@/lib/affiliate-routing/data.generated'
import { normaliseCountry } from '@/lib/affiliate-routing/resolve'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const headers = { 'Cache-Control': 'private, no-store' }
  // In-text button test (2026-12-16): the derived country only, so buttons and device cards can name the routed shop.
  if (sp.get('country') === '1') return NextResponse.json({ visitor_country: normaliseCountry(req.headers.get('x-vercel-ip-country')) ?? 'unknown' }, { headers })
  const offer = sp.get('offer') ?? ''
  if (!ROUTING_DATA.offers.includes(offer)) return NextResponse.json({ error: 'unknown offer' }, { status: 404, headers })
  const src = (CLICK_SOURCES as readonly string[]).includes(sp.get('src') ?? '') ? (sp.get('src') as ClickSource) : 'banner'
  const d = decideRoute({ offer, country: req.headers.get('x-vercel-ip-country'), lang: sp.get('lang') ?? 'en', src, internal: safeInternalPath(sp.get('internal')) })
  const r = d.resolved
  return NextResponse.json(
    { offer, visitor_country: r.country, route_step: r.step, destination_host: d.kind === 'internal' ? 'promptquorum.com' : r.host, intended_host: r.host, merchant: r.merchant,
      program: d.kind === 'external' ? r.program : 'none', has_tag: d.kind === 'external' && r.hasTag, live: d.kind === 'external', reason: d.reason },
    { headers },
  )
}
