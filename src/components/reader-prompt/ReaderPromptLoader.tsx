'use client'

// Loads the reader prompt only when the browser is idle, and marks the page as a review so that
// the other popups hold back (lib/reader-prompt/hold).

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { READER_PROMPT_ENABLED } from '@/lib/reader-prompt/config'
import { readerWindow } from '@/lib/reader-prompt/hold'
import type { ReaderPromptProps } from './ReaderPrompt'

const ReaderPrompt = dynamic(() => import('./ReaderPrompt'), { ssr: false })

export function ReaderPromptLoader(props: ReaderPromptProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!READER_PROMPT_ENABLED) return
    const w = readerWindow()
    w.__pqReviewSince = Date.now()
    const done = () => setReady(true)
    const idle = typeof window.requestIdleCallback === 'function'
    const id = idle ? window.requestIdleCallback(done, { timeout: 4000 }) : window.setTimeout(done, 2000)
    return () => {
      delete w.__pqReviewSince
      if (idle) window.cancelIdleCallback(id)
      else window.clearTimeout(id)
    }
  }, [props.app])

  return ready ? <ReaderPrompt key={props.app} {...props} /> : null
}
