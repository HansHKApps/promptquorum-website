// Small visitor actions: vote counts and votes, form counters, process rating, report, delete, ask for a human look.
import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { feedbackDb } from '@/lib/app-feedback/db'
import { ipSalt } from '@/lib/app-feedback/salt'
import { SUB_SET } from '@/lib/app-feedback/forms'
import { ALL_TAG, feedbackTag } from '@/lib/app-feedback/published'
import { sha256 } from '@/lib/app-feedback/submit'
import { LOCALES } from '@/lib/app-feedback/validate'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import { SafeRatelimit } from '@/lib/safe-ratelimit'

const limiter = new SafeRatelimit(40, '1 h', 'rl:appfb:act')
const app = z.string().regex(/^[a-z0-9-]{1,80}$/)
const id = z.uuid()
const token = z.string().min(10).max(64)

const body = z.discriminatedUnion('action', [
  z.object({ action: z.literal('vote'), app, kind: z.enum(['runs_yes', 'runs_no', 'use']), os: z.string().max(20).optional(), memory: z.string().max(10).optional() }),
  z.object({ action: z.literal('form'), app, session: z.uuid(), lang: z.enum(LOCALES), started: z.boolean(), sent: z.boolean(), field: z.string().regex(/^[a-zA-Z]{1,30}$/).optional() }),
  z.object({ action: z.literal('rate'), id, token, stars: z.number().int().min(1).max(5), comment: z.string().max(500).optional() }),
  z.object({ action: z.literal('review'), id, token }),
  z.object({ action: z.literal('delete'), id, token }),
  z.object({ action: z.literal('report'), id, reason: z.string().trim().min(3).max(500) }),
])

const enabled = () => process.env.APP_FEEDBACK_ENABLED === 'true'
const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function GET(req: NextRequest) {
  const slug = app.safeParse(req.nextUrl.searchParams.get('app'))
  if (!enabled() || !slug.success) return fail('not_found', 404)
  try {
    const db = await feedbackDb()
    const { rows } = await db.query('SELECT kind, count(*)::int AS n FROM feedback_signals WHERE app = $1 GROUP BY kind', [slug.data])
    return NextResponse.json(Object.fromEntries(rows.map((r) => [r.kind, r.n])), { headers: { 'Cache-Control': 'public, s-maxage=300' } })
  } catch {
    return fail('server', 500)
  }
}

export async function POST(req: NextRequest) {
  if (!enabled()) return fail('disabled', 404)
  const origin = req.headers.get('origin')
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail('origin', 403)
  const parsed = body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return fail('invalid', 400)
  const input = parsed.data
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '127.0.0.1'
  // One vote per visitor per app: the hash has no date in it, and is useless without the server's salt.
  const voter = sha256(`${ipSalt()}|vote|${ip}`).slice(0, 32)
  if (!(await limiter.limit(voter)).success) return fail('rate', 429)
  try {
    const db = await feedbackDb()
    const owns = async (entry: string, secret: string) =>
      (await db.query('SELECT app FROM feedback WHERE id = $1 AND delete_token_hash = $2', [entry, sha256(secret)])).rows[0]?.app as string | undefined

    if (input.action === 'vote' || input.action === 'form') {
      const tool = localAiApps.find((t) => t.slug === input.app)
      if (!tool?.categories[0]) return fail('unknown_app', 404)
      if (input.action === 'vote') {
        if (input.kind !== 'use') await db.query("DELETE FROM feedback_signals WHERE app = $1 AND voter = $2 AND kind IN ('runs_yes','runs_no')", [input.app, voter])
        await db.query('INSERT INTO feedback_signals (app, kind, voter, os, memory) VALUES ($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING', [input.app, input.kind, voter, input.os ?? null, input.memory ?? null])
      } else {
        await db.query(
          `INSERT INTO feedback_form_events (session, app, set_key, lang, started, sent, last_field) VALUES ($1,$2,$3,$4,$5,$6,$7)
           ON CONFLICT (session) DO UPDATE SET started = feedback_form_events.started OR excluded.started,
             sent = feedback_form_events.sent OR excluded.sent, last_field = coalesce(excluded.last_field, feedback_form_events.last_field)`,
          [input.session, input.app, SUB_SET[tool.categories[0]], input.lang, input.started, input.sent, input.field ?? null])
      }
    } else if (input.action === 'report') {
      await db.query("INSERT INTO feedback_reports (feedback_id, reason) SELECT id, $2 FROM feedback WHERE id = $1 AND status = 'published'", [input.id, input.reason])
    } else {
      const slug = await owns(input.id, input.token)
      if (!slug) return fail('not_found', 404)
      if (input.action === 'rate') {
        await db.query('INSERT INTO feedback_ratings (feedback_id, stars, comment) VALUES ($1,$2,$3) ON CONFLICT (feedback_id) DO UPDATE SET stars = excluded.stars, comment = excluded.comment', [input.id, input.stars, input.comment ?? null])
      } else if (input.action === 'review') {
        await db.query('UPDATE feedback SET review_requested = true, status = CASE WHEN status = \'failed\' THEN \'held\' ELSE status END WHERE id = $1', [input.id])
      } else {
        await db.query('DELETE FROM feedback WHERE id = $1', [input.id])
        revalidateTag(feedbackTag(slug), { expire: 0 })
        revalidateTag(ALL_TAG, { expire: 0 })
      }
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[app-feedback public]', err instanceof Error ? err.message : err)
    return fail('server', 500)
  }
}
