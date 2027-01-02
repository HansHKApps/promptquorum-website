import { PILOT_ARTICLES, pilotHreflang, pilotLangsFor, pilotUrl } from '@/lib/pilot/config'
import { loadPilotDoc } from '@/lib/pilot/load'
import { generateAlternates } from '@/lib/hreflang'
import { BASE, escapeXml } from '@/lib/sitemap/sitemap-shared'

export const dynamic = 'force-static'

export async function GET() {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  for (const path of Object.keys(PILOT_ARTICLES)) {
    const { languages } = generateAlternates(path)
    const alternates = { ...languages, ...pilotHreflang(path) }
    for (const lang of pilotLangsFor(path)) {
      xml += `  <url>\n    <loc>${escapeXml(pilotUrl(lang, path))}</loc>\n`
      for (const [hreflang, href] of Object.entries(alternates)) {
        xml += `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href.startsWith('http') ? href : `${BASE}${href}`)}" />\n`
      }
      xml += `    <lastmod>${loadPilotDoc(lang, path).meta.dateModified}</lastmod>\n  </url>\n`
    }
  }
  xml += '</urlset>\n'
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
