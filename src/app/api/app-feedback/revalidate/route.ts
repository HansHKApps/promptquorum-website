// Called by Heisenberg after a publish batch: refreshes the affected app pages without a deployment.
import { timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { feedbackTag } from '@/lib/app-feedback/published'

function authorised(header: string | null): boolean {
  const secret = process.env.APP_FEEDBACK_ADMIN_SECRET
  if (!secret || !header) return false
  const a = Buffer.from(header)
  const b = Buffer.from(`Bearer ${secret}`)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(req: NextRequest) {
  if (!authorised(req.headers.get('authorization'))) return NextResponse.json({ error: 'unauthorised' }, { status: 401 })
  const body = (await req.json().catch(() => null)) as { apps?: unknown } | null
  const apps = Array.isArray(body?.apps) ? body.apps.filter((a): a is string => typeof a === 'string' && /^[a-z0-9-]{1,80}$/.test(a)) : []
  if (!apps.length) return NextResponse.json({ error: 'apps required' }, { status: 400 })
  for (const app of apps) revalidateTag(feedbackTag(app), { expire: 0 })
  return NextResponse.json({ revalidated: apps.length })
}
