'use client'

// "Are you using this tool?" card on app review pages, shown after active reading (lib/reader-prompt).
// Storage is written only after the visitor clicks; showing the card stores nothing.

import { useEffect, useState } from 'react'
import { createReadingTracker } from '@/lib/reader-prompt/activeReading'
import { DONE_APPS_KEY, READER_PROMPT_ACTIVE_MS, READER_PROMPT_SLOT_ID, READER_PROMPT_TICK_MS, USED_APPS_KEY } from '@/lib/reader-prompt/config'
import { readerWindow } from '@/lib/reader-prompt/hold'
import { READER_PROMPT_STRINGS } from '@/lib/reader-prompt/strings'
import { claimPromptSlot, releasePromptSlot } from '@/lib/promptSlot'
import { testClickProps } from '@/lib/tracking/umami-events'
import { looksAutomated } from '@/components/local-ai-directory/directoryPopupConfig'

export interface ReaderPromptProps {
  app: string
  lang: string
  dir: 'ltr' | 'rtl'
}

function list(storage: 'local' | 'session', key: string): string[] {
  try {
    const v = JSON.parse(window[`${storage}Storage`].getItem(key) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

function remember(storage: 'local' | 'session', key: string, app: string): void {
  try {
    const apps = list(storage, key)
    if (!apps.includes(app)) window[`${storage}Storage`].setItem(key, JSON.stringify([...apps, app]))
  } catch {
    // storage blocked — the in-memory flag still stops a repeat on this page load
  }
}

export default function ReaderPrompt({ app, lang, dir }: ReaderPromptProps) {
  const [view, setView] = useState<'hidden' | 'ask' | 'using' | 'want'>('hidden')
  const t = READER_PROMPT_STRINGS[lang] ?? READER_PROMPT_STRINGS.en

  function track(event: string): void {
    try {
      const device = window.matchMedia('(max-width: 639px)').matches ? 'mobile' : 'desktop'
      const test = testClickProps()
      // `combo` repeats the values in one property: Umami reports one property per request, so Heisenberg cannot join them.
      window.umami?.track(event, { app, lang, device, ...test, combo: `${app}|${lang}|${device}|${test.is_test ? 'test' : 'live'}` })
    } catch {
      // analytics blocked
    }
  }

  useEffect(() => {
    if (looksAutomated()) return
    const w = readerWindow()
    const handled = () =>
      w.__pqReaderPromptShown?.includes(app) || list('local', USED_APPS_KEY).includes(app) || list('session', DONE_APPS_KEY).includes(app)
    if (handled()) return

    const tracker = createReadingTracker(window.scrollY)
    const onInput = () => tracker.input(Date.now())
    const onScroll = () => tracker.scroll(Date.now(), window.scrollY, window.innerHeight)
    const events = ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'touchmove', 'wheel'] as const
    for (const ev of events) window.addEventListener(ev, onInput, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const timer = window.setInterval(() => {
      const article = document.querySelector('article')?.getBoundingClientRect()
      const middle = window.innerHeight / 2
      const activeMs = tracker.tick(Date.now(), {
        visible: document.visibilityState === 'visible',
        // an open modal (search, cookie settings, Ask Hans) means the reader is not reading the page
        focused: document.hasFocus() && !document.querySelector('[aria-modal="true"]'),
        inArticle: Boolean(article && article.top < middle && article.bottom > middle),
      })
      if (activeMs < READER_PROMPT_ACTIVE_MS || handled()) return
      if (!claimPromptSlot(READER_PROMPT_SLOT_ID)) return
      window.clearInterval(timer)
      w.__pqReaderPromptShown = [...(w.__pqReaderPromptShown ?? []), app]
      setView('ask')
      track('feedback_prompt_shown')
    }, READER_PROMPT_TICK_MS)

    return () => {
      window.clearInterval(timer)
      for (const ev of events) window.removeEventListener(ev, onInput)
      window.removeEventListener('scroll', onScroll)
      releasePromptSlot(READER_PROMPT_SLOT_ID)
    }
    // one run per app; `track` only reads the props
  }, [app]) // eslint-disable-line react-hooks/exhaustive-deps

  function close(): void {
    if (view === 'ask') {
      remember('session', DONE_APPS_KEY, app)
      track('feedback_prompt_closed')
    }
    releasePromptSlot(READER_PROMPT_SLOT_ID)
    setView('hidden')
  }

  function answer(choice: 'using' | 'want'): void {
    remember('session', DONE_APPS_KEY, app)
    track(`feedback_prompt_${choice}`)
    if (choice === 'using') {
      remember('local', USED_APPS_KEY, app)
      fetch('/api/app-use', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ app, lang }),
        keepalive: true,
      }).catch(() => {})
    }
    setView(choice)
  }

  useEffect(() => {
    if (view === 'hidden') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (view === 'hidden') return null

  const button = 'inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[10px] px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

  return (
    <div
      role="dialog"
      aria-labelledby="reader-prompt-title"
      dir={dir}
      data-reader-prompt
      className={[
        // same place as the directory popup: above the floating buttons; full-width sheet on phones, bottom-left from sm
        'fixed z-[90] print:hidden',
        'bottom-0 inset-x-0 rounded-t-2xl sm:inset-x-auto sm:bottom-6 sm:w-[22rem] sm:rounded-2xl',
        dir === 'rtl' ? 'sm:left-24' : 'sm:left-6',
        'border border-border bg-white p-4 text-start shadow-lg',
      ].join(' ')}
    >
      <button
        type="button"
        onClick={close}
        aria-label={t.close}
        className="absolute end-1 top-1 flex h-11 w-11 items-center justify-center rounded-full text-xl leading-none text-text-secondary hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span aria-hidden="true">×</span>
      </button>
      <p id="reader-prompt-title" className="pe-10 text-base font-bold text-text-primary" aria-live="polite">
        {view === 'ask' ? t.question : view === 'using' ? t.thanks : t.congrats}
      </p>
      {view === 'ask' && (
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => answer('using')} className={`${button} bg-hub-violet text-white hover:opacity-90`}>
            {t.using}
          </button>
          <button type="button" onClick={() => answer('want')} className={`${button} border border-border text-text-primary hover:bg-surface`}>
            {t.want}
          </button>
        </div>
      )}
    </div>
  )
}
