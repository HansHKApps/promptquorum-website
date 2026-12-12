import { NextResponse } from 'next/server'
import { SUPPORTED_LANGS } from '@/components/search/search-utils'
import { readSearchEntries } from '@/lib/search/read-search-entries'

export const dynamic = 'force-static'

export function GET() {
  return NextResponse.json(SUPPORTED_LANGS.flatMap((lang) => readSearchEntries(lang)), {
    headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600' },
  })
}
