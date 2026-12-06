// /go/<offer>?lang=<xx>&page=<slug>&src=<picture|link_card|banner>&internal=</path>
// Country routing for affiliate offers (order 2026-12-04). Reads the visitor country from the Vercel header (derived code only),
// resolves the destination and answers HTTP 302. The IP address is never read, stored or logged; no event is written here
// (events stay client-side and consent-gated, see src/lib/affiliate-routing/client.ts). A missing header means "unknown country".
import { NextRequest, NextResponse } from 'next/server'
import { CLICK_SOURCES, decideRoute, safeInternalPath, type ClickSource } from '@/lib/affiliate-routing/route'
import { pageQueryFor } from '@/lib/affiliate-routing/page-queries'
import { contentForPath, placementForGoSource, withUtm } from '@/lib/outbound-utm'
import { ROUTING_DATA } from '@/lib/affiliate-routing/data.generated'
import { resolveDevice } from '@/lib/affiliate-routing/devices'

export const dynamic = 'force-dynamic'

const LANGS = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']

export async function GET(req: NextRequest, ctx: { params: Promise<{ offer: string }> }) {
  const { offer } = await ctx.params
  const sp = req.nextUrl.searchParams
  const lang = LANGS.includes(sp.get('lang') ?? '') ? (sp.get('lang') as string) : 'en'
  const src = (CLICK_SOURCES as readonly string[]).includes(sp.get('src') ?? '') ? (sp.get('src') as ClickSource) : 'banner'
  const internal = safeInternalPath(sp.get('internal'))
  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
  // Device keys (src/lib/affiliate-routing/devices.ts): /go/beelink-ser8 -> contract shop, else the brand's own site, else the country shop with the device as search term.
  const dev = resolveDevice(offer, req.headers.get('x-vercel-ip-country'), lang)
  if (dev) {
    const pagePath = '/' + (sp.get('page') ?? '').replace(/^\/+/, '')
    return NextResponse.redirect(new URL(withUtm(dev.destination, { campaign: placementForGoSource(src), content: contentForPath(pagePath) })), { status: 302, headers })
  }
  if (!ROUTING_DATA.offers.includes(offer)) return NextResponse.redirect(new URL(internal ?? '/', req.nextUrl.origin), { status: 302, headers })
  const d = decideRoute({ offer, country: req.headers.get('x-vercel-ip-country'), lang, src, internal, query: pageQueryFor(sp.get('page'), sp.get('slot')) })
  // Order U1: the one place where a /go target gets the source tag (server side; the DOM tagger cannot see it). withUtm keeps every existing parameter
  // (shop search, later partner tags), never double-tags and skips hosts on SKIP_HOSTS.
  const pagePath = '/' + (sp.get('page') ?? '').replace(/^\/+/, '')
  const target = d.kind === 'internal' ? d.target : withUtm(d.target, { campaign: placementForGoSource(src), content: contentForPath(pagePath) })
  const to = d.kind === 'internal' ? new URL(target, req.nextUrl.origin) : new URL(target)
  return NextResponse.redirect(to, { status: 302, headers })
}
