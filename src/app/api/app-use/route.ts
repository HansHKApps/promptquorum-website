import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { ALL_LANGS } from '@/lib/i18n/constants'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import { redis } from '@/lib/redis'
import { SafeRatelimit } from '@/lib/safe-ratelimit'

// "I'm using it" counter from the reader prompt on review pages. Stores one number per app and
// language (hash pq:app_use, field "<app>:<lang>") — no visitor data. The IP is only used, as a
// daily-salted hash, for rate limiting.

const APPS = new Set(localAiApps.map((a) => a.slug))
const LANGS: readonly string[] = ALL_LANGS
const ipLimiter = new SafeRatelimit(20, '1 h', 'rl:app-use:ip')

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '127.0.0.1'
  const day = new Date().toISOString().slice(0, 10)
  const key = createHash('sha256').update(`${process.env.UPSTASH_REDIS_REST_TOKEN}:${day}:${ip}`).digest('hex').slice(0, 32)
  if (!(await ipLimiter.limit(key)).success) return NextResponse.json({ ok: false }, { status: 429 })

  const body = await req.json().catch(() => null)
  const app = typeof body?.app === 'string' ? body.app : ''
  const lang = typeof body?.lang === 'string' ? body.lang : ''
  if (!APPS.has(app) || !LANGS.includes(lang)) return NextResponse.json({ ok: false }, { status: 400 })

  try {
    await redis.hincrby('pq:app_use', `${app}:${lang}`, 1)
  } catch (err) {
    console.error('[app-use] count not stored', err)
    return NextResponse.json({ ok: false }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
