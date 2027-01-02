// POST: spelling and grammar correction of a text before it is sent. Stores nothing.
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { CORRECT_DAILY_CAP, correctText } from '@/lib/app-feedback/correct'
import { ipSalt } from '@/lib/app-feedback/salt'
import { sha256 } from '@/lib/app-feedback/submit'
import { LOCALES, TEXT_MAX, TEXT_MIN } from '@/lib/app-feedback/validate'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import { SafeRatelimit } from '@/lib/safe-ratelimit'

const hourly = new SafeRatelimit(6, '1 h', 'rl:appfb:fix')
const everyone = new SafeRatelimit(CORRECT_DAILY_CAP, '1 d', 'rl:appfb:fixall')

const body = z.object({ app: z.string().regex(/^[a-z0-9-]{1,80}$/), lang: z.enum(LOCALES), text: z.string().trim().min(TEXT_MIN).max(TEXT_MAX) })

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(req: NextRequest) {
  if (process.env.APP_FEEDBACK_ENABLED !== 'true') return fail('disabled', 404)
  const origin = req.headers.get('origin')
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail('origin', 403)

  const parsed = body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return fail('invalid', 400)
  if (!localAiApps.some((t) => t.slug === parsed.data.app)) return fail('unknown_app', 404)

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '127.0.0.1'
  const ipHash = sha256(`${ipSalt()}|${new Date().toISOString().slice(0, 10)}|${ip}`).slice(0, 32)
  if (!(await hourly.limit(ipHash)).success || !(await everyone.limit('all')).success) return fail('rate', 429)

  try {
    return NextResponse.json({ corrected: await correctText(parsed.data.text) })
  } catch (err) {
    console.error('[app-feedback] correction unavailable:', err instanceof Error ? err.message : err)
    return fail('unavailable', 502)
  }
}
