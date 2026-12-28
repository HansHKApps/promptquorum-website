'use client'

import { createContext, useContext, type ReactNode } from 'react'
import Link from 'next/link'
import type { TopLink } from '@/lib/top-links'

const TopLinksContext = createContext<TopLink[]>([])

const HEADING: Record<string, string> = {
  en: 'Related reading',
  de: 'Passend dazu',
  fr: 'À lire aussi',
  ja: '関連記事',
  zh: '相关阅读',
  es: 'Lecturas relacionadas',
  pt: 'Leia também',
  ar: 'مقالات ذات صلة',
  ko: '관련 글',
}

export function TopLinksProvider({ items, children }: { items: TopLink[]; children: ReactNode }) {
  return <TopLinksContext.Provider value={items}>{children}</TopLinksContext.Provider>
}

// The first cards sit near the top; long articles show the rest at the end.
const TOP_CARDS = 6

// Sentence with a text link near the top of busy pages; comes from the server with the cards.
function InTextLink() {
  const entry = useContext(TopLinksContext).find((item) => item.sentence)
  const match = entry?.title.match(/^(.*)\[(.+)\](.*)$/)
  if (!entry || !match) return null
  return (
    <p className="my-4 text-base leading-relaxed text-text-primary">
      {match[1]}
      <Link href={entry.href} prefetch={false} className="underline" data-umami-event="top-link" data-umami-event-kind="in-text">
        {match[2]}
      </Link>
      {match[3]}
    </p>
  )
}

// Cards only; the sentence is rendered separately.
function useCards(): TopLink[] {
  return useContext(TopLinksContext).filter((item) => !item.sentence)
}

export function TopLinks({ lang }: { lang: string }) {
  return (
    <>
      <InTextLink />
      <Cards lang={lang} items={useCards().slice(0, TOP_CARDS)} />
    </>
  )
}

export function MoreLinks({ lang }: { lang: string }) {
  return <Cards lang={lang} items={useCards().slice(TOP_CARDS)} />
}

function Cards({ lang, items }: { lang: string; items: TopLink[] }) {
  if (items.length === 0) return null
  return (
    <nav aria-label={HEADING[lang] ?? HEADING.en} className="my-4">
      <p className="text-sm font-semibold text-text-primary mb-2">{HEADING[lang] ?? HEADING.en}</p>
      <ul className="grid gap-3 sm:grid-cols-3 items-start">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={false}
              className="group flex h-full gap-3 sm:flex-col sm:gap-2"
              data-umami-event="top-link"
              data-umami-event-kind={item.image ? 'picture' : 'text'}
            >
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-24 sm:w-full aspect-video object-cover rounded-lg border border-gray-200 group-hover:opacity-80"
                />
              )}
              <span className="text-sm leading-snug underline text-text-primary group-hover:opacity-80">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
