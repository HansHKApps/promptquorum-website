'use client'

import { useState } from 'react'
import type { Language } from '@/lib/blog/blogContent'
import { HomeIcon } from './HomeIcon'
import { SURFACE_CLASS } from './homeSurface'
import { t } from './home-i18n'

export function FeedbackBlock({ lang = 'en' }: { lang?: Language }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    setStatus('sending')
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer: text.trim() }),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      setText('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={`rounded-xl border ${SURFACE_CLASS.stat} p-4 h-full flex flex-col`}>
      <h3 className="text-sm font-bold text-text-primary mb-2 flex items-center gap-2">
        <HomeIcon name="feedback" />
        {t('feedbackQuestion', lang)}
      </h3>
      {status === 'sent' ? (
        <p className="text-sm text-primary">{t('feedbackThanks', lang)}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t('feedbackPlaceholder', lang)}
            rows={2}
            maxLength={1000}
            className="w-full resize-none rounded-lg border border-border bg-surface p-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="submit"
            disabled={status === 'sending' || !text.trim()}
            className="self-start rounded-full border border-transparent bg-gradient-to-r from-[#1a0b3d] via-[#3b1d8f] to-[#7c3aed] px-5 py-2 text-xs font-extrabold text-white ring-2 ring-white shadow-[0_6px_16px_-4px_rgba(103,80,164,0.7),0_0_12px_rgba(192,132,252,0.45)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-4px_rgba(103,80,164,0.8),0_0_18px_2px_rgba(192,132,252,0.65)] disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {status === 'sending' ? t('feedbackSending', lang) : t('feedbackSend', lang)}
          </button>
          {status === 'error' && <p className="text-xs text-tertiary">{t('feedbackError', lang)}</p>}
        </form>
      )}
      <a
        href="mailto:hello@promptquorum.com?subject=I%27m%20a%20founder"
        className="mt-3 text-xs text-text-muted hover:text-primary hover:underline self-start"
      >
        {t('feedbackFounderLink', lang)}
      </a>
    </div>
  )
}
