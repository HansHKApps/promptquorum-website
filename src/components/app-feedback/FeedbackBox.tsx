'use client'
// One-screen form in a native dialog (full screen on phones), one-click votes, result and process rating.
import { useEffect, useRef, useState } from 'react'
import { COMMON_FIELDS, SET_FIELDS, type SetKey } from '@/lib/app-feedback/forms'
import { fieldLabel, optionLabel, tr, type Lang } from '@/lib/app-feedback/labels'
import { proposeCorrection } from '@/lib/app-feedback/propose'

const CONTACT = 'hello@promptquorum.com'
type Result =
  | { type: 'pass' }
  | { type: 'fail'; explanation: string }
  | { type: 'error'; key: 'e_rate' | 'e_link' | 'e_duplicate' | 'e_required' | 'e_server' }
type Sent = { id: string; token: string }

const post = (url: string, data: unknown) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), keepalive: true })
const track = (event: string, data?: Record<string, string>) => {
  try { window.umami?.track(event, data) } catch { /* blocked */ }
}
const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* private mode */ } },
}

function guessOs(): string {
  const ua = navigator.userAgent
  return /Android/.test(ua) ? 'android' : /iPhone|iPad/.test(ua) ? 'ios' : /Mac/.test(ua) ? 'macos' : /Windows/.test(ua) ? 'windows' : /Linux/.test(ua) ? 'linux' : ''
}

const input = 'w-full rounded-lg border border-primary/30 bg-transparent p-2 text-sm'
const button = 'rounded-lg border border-primary/40 px-3 py-2 text-sm font-semibold hover:bg-primary/10'
const primary = 'rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60'

export function FeedbackBox({ app, appName, set, lang }: { app: string; appName: string; set: SetKey; lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const session = useRef('')
  const openedAt = useRef(0)
  const started = useRef(false)
  const lastField = useRef<string | undefined>(undefined)
  const [tab, setTab] = useState<'feedback' | 'maker_message'>('feedback')
  const [works, setWorks] = useState('')
  const [text, setText] = useState('')
  const [name, setName] = useState('')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [claimsMaker, setClaimsMaker] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [website, setWebsite] = useState('')
  const [busy, setBusy] = useState(false)
  /** set while the writer is asked to confirm the corrected text; `text` keeps what they wrote */
  const [proposal, setProposal] = useState<string | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const [sent, setSent] = useState<Sent | null>(null)
  const [stars, setStars] = useState(0)
  const [asked, setAsked] = useState(false)
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [voted, setVoted] = useState(false)
  const [notice, setNotice] = useState('')
  const [makerCode, setMakerCode] = useState('')
  const draftKey = `pq-fb-draft:${app}`
  const prefix = lang === 'en' ? '' : `/${lang}`

  useEffect(() => {
    fetch(`/api/app-feedback/public?app=${app}`).then((r) => (r.ok ? r.json() : {})).then(setCounts).catch(() => {})
    const params = new URLSearchParams(location.search)
    const maker = params.get('maker')
    if (maker) setMakerCode(maker)
    const token = params.get('delete'), entry = params.get('entry')
    if (token && entry && window.confirm(tr('deleteLink', lang))) {
      post('/api/app-feedback/public', { action: 'delete', id: entry, token }).then((r) => r.ok && setNotice(tr('deleted', lang))).catch(() => {})
    }
  }, [app, lang])

  const report = (sentNow = false) => {
    post('/api/app-feedback/public', { action: 'form', app, session: session.current, lang, started: started.current, sent: sentNow, field: lastField.current }).catch(() => {})
  }
  const touched = (field: string) => {
    lastField.current = field
    if (!started.current) { started.current = true; report() }
  }

  function open() {
    if (!session.current) {
      session.current = crypto.randomUUID()
      openedAt.current = Date.now()
      try {
        const draft = JSON.parse(store.get(draftKey) ?? '{}')
        setText(draft.text ?? '')
        setWorks(draft.works ?? '')
        setName(draft.name ?? '')
        setAnswers({ os: guessOs(), usedLang: lang, ...draft.answers })
      } catch {
        setAnswers({ os: guessOs(), usedLang: lang })
      }
      report()
      track('feedback_open', { set, locale: lang })
    }
    dialog.current?.showModal()
  }
  function close() {
    if (started.current && !sent) report()
    dialog.current?.close()
  }

  useEffect(() => {
    if (session.current) store.set(draftKey, JSON.stringify({ text, works, name, answers }))
  }, [draftKey, text, works, name, answers])

  async function send() {
    const needsWorks = tab === 'feedback' && !makerCode
    if (text.trim().length < 40 || !accepted || (needsWorks && !works)) return setResult({ type: 'error', key: 'e_required' })
    setBusy(true)
    setResult(null)
    const corrected = await proposeCorrection(text, (signal) => fetch('/api/app-feedback/correct', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app, lang, text }), signal,
    }))
    if (corrected === null) return submit(text)
    setProposal(corrected)
    setBusy(false)
  }

  async function submit(confirmed: string) {
    if (confirmed.trim().length < 40) return setResult({ type: 'error', key: 'e_required' })
    setBusy(true)
    setResult(null)
    try {
      const res = await post('/api/app-feedback', {
        app, kind: tab, lang, text: confirmed, name: name || undefined, works: tab === 'feedback' && works ? works : undefined,
        claimsMaker: claimsMaker || !!makerCode, accepted, answers: Object.fromEntries(Object.entries(answers).filter(([, v]) => v)),
        elapsedMs: Date.now() - openedAt.current, website: website || undefined, makerCode: makerCode || undefined,
        replyTo: new URLSearchParams(location.search).get('reply') ?? undefined,
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 429) return setResult({ type: 'error', key: 'e_rate' })
      if (!res.ok) return setResult({ type: 'error', key: 'e_server' })
      if (data.result === 'rejected') return setResult({ type: 'error', key: data.reason === 'link' ? 'e_link' : data.reason === 'duplicate' ? 'e_duplicate' : 'e_server' })
      setProposal(null)
      setSent({ id: data.id, token: data.deleteToken })
      setResult(data.result === 'fail' ? { type: 'fail', explanation: data.explanation } : { type: 'pass' })
      if (data.result !== 'fail') store.set(draftKey, '{}')
      report(true)
      track('feedback_submit', { set, locale: lang, kind: tab })
      track('feedback_result', { result: data.result })
    } catch {
      setResult({ type: 'error', key: 'e_server' })
    } finally {
      setBusy(false)
    }
  }

  async function vote(kind: 'runs_yes' | 'runs_no' | 'use') {
    setVoted(true)
    setCounts((c) => ({ ...c, [kind]: (c[kind] ?? 0) + 1 }))
    track('feedback_signal', { kind })
    await post('/api/app-feedback/public', { action: 'vote', app, kind, os: guessOs() || undefined }).catch(() => {})
  }

  const select = (field: string, options: readonly string[]) => (
    <label key={field} className="block text-xs text-text-secondary">
      {fieldLabel(field, lang)}
      <select className={input} value={answers[field] ?? ''} onChange={(e) => { touched(field); setAnswers((a) => ({ ...a, [field]: e.target.value })) }}>
        <option value="">–</option>
        {options.map((o) => <option key={o} value={o}>{optionLabel(field, o, lang)}</option>)}
      </select>
    </label>
  )
  const common = Object.entries(COMMON_FIELDS).filter(([k]) =>
    (k !== 'chipTier' || /^m\d$/.test(answers.chip ?? '')) && (k !== 'vram' || /^(rtx|amd|intel)/.test(answers.chip ?? '')))
  const shown = (kind: string) => ((counts[kind] ?? 0) >= 3 ? ` (${counts[kind]})` : '')

  return (
    <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
      <p className="text-sm text-text-primary">{tr('invite', lang, { app: appName })}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className={primary} onClick={open}>{tr('give', lang)}</button>
        <span className="text-sm ms-2">{tr('runsQ', lang)}:</span>
        <button type="button" className={button} disabled={voted} onClick={() => vote('runs_yes')}>{tr('yes', lang)}{shown('runs_yes')}</button>
        <button type="button" className={button} disabled={voted} onClick={() => vote('runs_no')}>{tr('no', lang)}{shown('runs_no')}</button>
        <button type="button" className={button} disabled={voted} onClick={() => vote('use')}>{tr('iUse', lang)}{shown('use')}</button>
      </div>
      {voted && <p className="mt-2 text-xs text-text-secondary">{tr('thanksVote', lang)}</p>}
      {Object.values(counts).some((n) => n >= 3) && <p className="mt-2 text-xs text-text-secondary">{tr('byVisitors', lang)}</p>}
      {notice && <p className="mt-2 text-sm">{notice}</p>}

      <dialog ref={dialog} onCancel={() => report()} dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-label={tr('give', lang)}
        className="m-auto w-full max-w-3xl rounded-2xl bg-white p-5 text-gray-900 shadow-2xl backdrop:bg-black/60 max-sm:h-full max-sm:max-h-full max-sm:max-w-full max-sm:rounded-none">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold">{appName}</h3>
          <button type="button" className={button} onClick={close}>{tr('close', lang)}</button>
        </div>

        {result?.type === 'pass' || result?.type === 'fail' ? (
          <div className="mt-4 space-y-4 text-sm" role="status">
            {result.type === 'pass' ? <p className="text-base font-semibold">{tr('thanks', lang)}</p> : (
              <>
                <p className="font-semibold">{tr('failed', lang)}</p>
                <p dir="auto">{result.explanation}</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={primary} onClick={() => { setResult(null); setSent(null) }}>{tr('edit', lang)}</button>
                  {asked ? <span>{tr('asked', lang)}</span> : (
                    <button type="button" className={button} onClick={() => { setAsked(true); if (sent) post('/api/app-feedback/public', { action: 'review', id: sent.id, token: sent.token }).catch(() => {}) }}>{tr('askHans', lang)}</button>
                  )}
                </div>
              </>
            )}
            {sent && (
              <>
                <div>
                  <p>{tr('rate', lang)}</p>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" aria-label={`${n}/5`} className="text-2xl px-1" onClick={() => {
                      setStars(n)
                      track('feedback_rate', { stars: String(n) })
                      post('/api/app-feedback/public', { action: 'rate', id: sent.id, token: sent.token, stars: n }).catch(() => {})
                    }}>{n <= stars ? '★' : '☆'}</button>
                  ))}
                </div>
                <p className="break-all text-xs text-gray-600">{tr('deleteLink', lang)} <span dir="ltr">{`${location.origin}${location.pathname}?delete=${sent.token}&entry=${sent.id}`}</span></p>
              </>
            )}
          </div>
        ) : proposal !== null ? (
          <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); submit(proposal) }}>
            <label className="block text-sm font-semibold">
              {tr('corrected', lang)}
              <textarea className={`${input} font-normal`} rows={6} maxLength={2000} dir="auto" autoFocus value={proposal} onChange={(e) => setProposal(e.target.value)} />
            </label>
            <div className="text-sm">
              <p className="font-semibold">{tr('yourOwn', lang)}</p>
              <p className="whitespace-pre-line rounded-lg bg-gray-100 p-2 text-gray-700" dir="auto">{text}</p>
            </div>
            {result?.type === 'error' && <p className="text-sm font-semibold text-red-700" role="alert">{tr(result.key, lang)}</p>}
            <div className="flex flex-wrap gap-2">
              <button type="submit" className={primary} disabled={busy}>{busy ? tr('sending', lang) : tr('sendCorrected', lang)}</button>
              <button type="button" className={button} disabled={busy} onClick={() => submit(text)}>{tr('keepMine', lang)}</button>
            </div>
          </form>
        ) : (
          <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); send() }}>
            <div className="flex gap-2">
              {(['feedback', 'maker_message'] as const).map((k) => (
                <button key={k} type="button" aria-pressed={tab === k} className={tab === k ? primary : button} onClick={() => setTab(k)}>
                  {tr(k === 'feedback' ? 'tabFeedback' : 'tabMaker', lang)}
                </button>
              ))}
            </div>
            {tab === 'maker_message' && <p className="rounded-lg bg-amber-100 p-2 text-sm font-semibold">{tr('publicMsg', lang)}</p>}
            {tab === 'feedback' && (
              <fieldset>
                <legend className="text-sm font-semibold">{tr('works', lang)}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {(['yes', 'problems', 'no'] as const).map((w) => (
                    <button key={w} type="button" aria-pressed={works === w} className={works === w ? primary : button} onClick={() => { touched('works'); setWorks(w) }}>{tr(`w_${w}`, lang)}</button>
                  ))}
                </div>
              </fieldset>
            )}
            <label className="block text-sm font-semibold">
              {tr('yourText', lang)}
              <textarea className={`${input} font-normal`} rows={4} maxLength={2000} dir="auto" placeholder={tr('hint', lang)} value={text} onChange={(e) => { touched('text'); setText(e.target.value) }} />
            </label>
            <p className="text-xs font-semibold text-gray-600">{tr('optional', lang)}</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
              {common.map(([k, o]) => select(k, o))}
              {Object.entries(SET_FIELDS[set]).map(([k, o]) => select(k, o))}
              <label className="block text-xs text-gray-600">
                {tr('name', lang)}
                <input className={input} maxLength={40} value={name} onChange={(e) => { touched('name'); setName(e.target.value) }} />
              </label>
            </div>
            {!makerCode && (
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={claimsMaker} onChange={(e) => { touched('maker'); setClaimsMaker(e.target.checked) }} />{tr('isMaker', lang)}</label>
            )}
            {makerCode && <p className="text-sm font-semibold">✔ {tr('fromMaker', lang)}</p>}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" value={website} onChange={(e) => setWebsite(e.target.value)} />
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" checked={accepted} onChange={(e) => { touched('accept'); setAccepted(e.target.checked) }} />
              <span>
                {tr('accept', lang)}{' '}
                <a className="underline" href={`${prefix}/feedback/rules`} target="_blank">{tr('rules', lang)}</a>{' · '}
                <a className="underline" href={`${prefix}/privacy#app-feedback`} target="_blank">{tr('privacy', lang)}</a>
              </span>
            </label>
            {result?.type === 'error' && <p className="text-sm font-semibold text-red-700" role="alert">{tr(result.key, lang)}</p>}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="submit" className={primary} disabled={busy}>{busy ? tr('sending', lang) : tr('send', lang)}</button>
              <a className="text-xs underline" href={`mailto:${CONTACT}`}>{tr('contact', lang)}: {CONTACT}</a>
            </div>
          </form>
        )}
      </dialog>
    </div>
  )
}
