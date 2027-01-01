// POST: one piece of app feedback. Off unless APP_FEEDBACK_ENABLED is "true".
import { NextRequest, NextResponse } from 'next/server'
import { cleanUp } from '@/lib/app-feedback/admin'
import { checkFeedback } from '@/lib/app-feedback/check'
import { feedbackDb } from '@/lib/app-feedback/db'
import { ipSalt } from '@/lib/app-feedback/salt'
import { SUB_SET } from '@/lib/app-feedback/forms'
import { sha256, submitFeedback } from '@/lib/app-feedback/submit'
import { submitSchema } from '@/lib/app-feedback/validate'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import { SafeRatelimit } from '@/lib/safe-ratelimit'

const hourly = new SafeRatelimit(3, '1 h', 'rl:appfb:h')
const daily = new SafeRatelimit(10, '1 d', 'rl:appfb:d')

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(req: NextRequest) {
  if (process.env.APP_FEEDBACK_ENABLED !== 'true') return fail('disabled', 404)
  // Browsers send Origin on POST; refuse other sites.
  const origin = req.headers.get('origin')
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail('origin', 403)

  const parsed = submitSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'invalid', fields: parsed.error.issues.map((i) => i.path.join('.')) }, { status: 400 })
  const input = parsed.data

  const tool = localAiApps.find((t) => t.slug === input.app)
  const category = tool?.categories[0]
  if (!tool || !category) return fail('unknown_app', 404)

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '127.0.0.1'
  // The stored hash changes every day, so it cannot follow a visitor across days.
  const ipHash = sha256(`${ipSalt()}|${new Date().toISOString().slice(0, 10)}|${ip}`).slice(0, 32)
  if (!(await hourly.limit(ipHash)).success || !(await daily.limit(ipHash)).success) return fail('rate', 429)

  const app = { name: tool.name, tagline: tool.tagline.en ?? '', categories: [...tool.categories], set: SUB_SET[category] }
  try {
    const db = await feedbackDb()
    // Keeps the deletion periods of the privacy policy even when nobody opens the review screen.
    await cleanUp(db).catch((err) => console.error('[app-feedback] cleanup', err instanceof Error ? err.message : err))
    const makerVerified = !!input.makerCode && (await db.query('SELECT 1 FROM feedback_maker_codes WHERE code_hash = $1 AND app = $2 AND active', [sha256(input.makerCode), input.app])).rowCount === 1
    const out = await submitFeedback(input, {
      db,
      makerVerified,
      app,
      ipHash,
      check: (answers, text) => checkFeedback(app, input.kind, answers, text),
    })
    return NextResponse.json(out)
  } catch (err) {
    console.error('[app-feedback]', err instanceof Error ? err.message : err)
    return fail('server', 500)
  }
}
