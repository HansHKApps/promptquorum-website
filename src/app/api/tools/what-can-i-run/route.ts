// Thin adapter over the exact same searchApps() the MCP server's search_apps
// tool uses — both import it from src/lib/power-local-llm/app-search.ts (see
// that file's header comment for why this imports it directly rather than
// via src/lib/mcp/tools.ts, which re-exports the same function but also
// pulls in the full multi-cluster content graph as a side effect of import).

import { NextResponse } from 'next/server'
import { searchApps } from '@/lib/power-local-llm/app-search'
import { CATEGORY_GROUPS } from '@/lib/power-local-llm/apps/categories'
import { INSTALL_EFFORT_KEYS } from '@/lib/power-local-llm/apps/types'

const USE_CASES: string[] = ['chat', 'code', 'agent', 'docs', 'image', 'audio', 'phone', 'build', 'serve']

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function parseNumber(value: string | null): number | undefined {
  if (!value) return undefined
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : undefined
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const pick = <T extends string>(value: string | null, allowed: readonly T[]): T | undefined =>
    value && (allowed as readonly string[]).includes(value) ? (value as T) : undefined
  const categoryRaw = searchParams.get('category')
  const useCaseRaw = searchParams.get('useCase')

  const result = searchApps({
    os: searchParams.get('os') || undefined,
    ramGb: parseNumber(searchParams.get('ramGb')),
    vramGb: parseNumber(searchParams.get('vramGb')),
    category: categoryRaw && CATEGORY_GROUPS.some((g) => g.key === categoryRaw) ? categoryRaw : undefined,
    useCase: useCaseRaw && USE_CASES.includes(useCaseRaw) ? useCaseRaw : undefined,
    price: pick(searchParams.get('price'), ['free', 'freemium', 'paid'] as const),
    installEffort: pick(searchParams.get('installEffort'), INSTALL_EFFORT_KEYS),
    sortBy: pick(searchParams.get('sortBy'), ['stars', 'recent', 'easiest'] as const),
    activeOnly: searchParams.get('activeOnly') === '1',
    localOnly: searchParams.get('localOnly') === '1',
    // Full-page UI, not an LLM context budget: page size is chosen by the visitor (searchApps caps at 60).
    limit: parseNumber(searchParams.get('limit')) ?? 24,
    offset: parseNumber(searchParams.get('offset')),
  })

  return NextResponse.json(result, {
    headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
