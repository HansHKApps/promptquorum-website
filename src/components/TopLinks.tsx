'use client'

import { createContext, useContext, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { TopLink } from '@/lib/top-links'
import intext from '@/lib/top-links/intext.json'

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

// Hand-written sentence with a text link near the top of the busiest pages, keyed by English path.
const INTEXT = intext as Record<string, Record<string, string>>

function InTextLink({ lang }: { lang: string }) {
  // The pathname carries the language prefix for every locale except English.
  const path = (usePathname() ?? '').replace(/^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/, '')
  const entry = INTEXT[path]
  const match = entry?.[lang]?.match(/^(.*)\[(.+)\](.*)$/)
  if (!entry || !match) return null
  const prefix = lang === 'en' ? '' : `/${lang}`
  return (
    <p className="my-4 text-base leading-relaxed text-text-primary">
      {match[1]}
      <Link href={`${prefix}${entry.to}`} prefetch={false} className="underline" data-umami-event="top-link" data-umami-event-kind="in-text">
        {match[2]}
      </Link>
      {match[3]}
    </p>
  )
}

export function TopLinks({ lang }: { lang: string }) {
  return (
    <>
      <InTextLink lang={lang} />
      <Cards lang={lang} items={useContext(TopLinksContext).slice(0, TOP_CARDS)} />
    </>
  )
}

export function MoreLinks({ lang }: { lang: string }) {
  return <Cards lang={lang} items={useContext(TopLinksContext).slice(TOP_CARDS)} />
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
