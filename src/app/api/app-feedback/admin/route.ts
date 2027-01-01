import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { EditRefused, cleanUp, createMakerCode, editEntry, handleReport, markSentToMaker, overview, publishOne, setStatus, signedByOwner } from '@/lib/app-feedback/admin'
import { feedbackDb } from '@/lib/app-feedback/db'
import { ALL_TAG, feedbackTag } from '@/lib/app-feedback/published'
import { translateFeedback } from '@/lib/app-feedback/translate'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'

export const maxDuration = 60

function refresh(apps: string[]) {
  for (const app of apps) revalidateTag(feedbackTag(app), { expire: 0 })
  if (apps.length) revalidateTag(ALL_TAG, { expire: 0 })
}

export async function POST(req: NextRequest) {
  const raw = await req.text()
  if (raw.length > 100_000 || !signedByOwner(req.headers.get('x-pq-time'), req.headers.get('x-pq-signature'), raw)) {
    return NextResponse.json({ error: 'unauthorised' }, { status: 401 })
  }
  try {
    const body = JSON.parse(raw)
    const db = await feedbackDb()
    const ids: string[] = Array.isArray(body.ids) ? body.ids.filter((i: unknown) => typeof i === 'string') : []
    switch (body.action) {
      case 'overview':
        await cleanUp(db)
        return NextResponse.json(await overview(db))
      case 'status': {
        if (!['pending', 'held', 'rejected', 'hidden'].includes(body.status)) break
        const apps = await setStatus(db, ids, body.status)
        refresh(apps)
        return NextResponse.json({ ok: true, apps })
      }
      // One entry per request: translating takes a few seconds, and a failure affects only that entry.
      case 'publish': {
        const app = await publishOne(db, String(body.id), translateFeedback)
        if (app) refresh([app])
        return NextResponse.json({ ok: true, published: app !== null })
      }
      case 'edit': {
        const done = await editEntry(db, String(body.id), String(body.text ?? ''), translateFeedback)
        if (done.published) refresh([done.app])
        return NextResponse.json({ ok: true })
      }
      case 'maker-code': {
        const page = localAiApps.find((a) => a.slug === body.app)?.reviewSlug
        if (!page) break
        const code = await createMakerCode(db, body.app)
        return NextResponse.json({ code, url: `https://www.promptquorum.com/power-local-llm/${page}?maker=${code}` })
      }
      case 'sent-to-maker':
        await markSentToMaker(db, ids)
        return NextResponse.json({ ok: true })
      case 'report-handled':
        await handleReport(db, Number(body.id))
        return NextResponse.json({ ok: true })
    }
    return NextResponse.json({ error: 'unknown action' }, { status: 400 })
  } catch (err) {
    if (err instanceof EditRefused) return NextResponse.json({ error: err.message }, { status: 400 })
    console.error('[app-feedback admin]', err instanceof Error ? err.message : err)
    return NextResponse.json({ error: err instanceof Error ? err.message.slice(0, 200) : 'server' }, { status: 500 })
  }
}
