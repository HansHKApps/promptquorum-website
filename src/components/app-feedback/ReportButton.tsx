'use client'
import { useState } from 'react'
import { tr, type Lang } from '@/lib/app-feedback/labels'

export function ReportButton({ id, lang }: { id: string; lang: Lang }) {
  const [done, setDone] = useState(false)
  if (done) return <p className="mt-2 text-xs text-text-secondary">{tr('reported', lang)}</p>
  return (
    <button type="button" className="mt-2 text-xs text-text-secondary underline" onClick={async () => {
      const reason = window.prompt(tr('reportWhy', lang))?.trim()
      if (!reason) return
      const res = await fetch('/api/app-feedback/public', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'report', id, reason }) }).catch(() => null)
      if (res?.ok) setDone(true)
    }}>
      {tr('report', lang)}
    </button>
  )
}
