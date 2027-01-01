import { Fragment } from 'react'
import { notFound } from 'next/navigation'
import { AffiliateLink } from '@/components/AffiliateLink'
import { parseContentBlocks } from '@/lib/parseContentBlocks'
import { hasMonetisedAffiliateLinks } from '@/lib/tracking/affiliate'
import { AUTHOR_NAME, AUTHOR_PATH, authorPerson, authorRef } from '@/lib/author'
import { PILOT_ARTICLES, PILOT_LANGS, pilotLangsFor, pilotUrl, type PilotLang } from '@/lib/pilot/config'
import { PILOT_LABELS, type PilotLabels } from '@/lib/pilot/labels'
import { loadPilotDoc, loadPilotTables, type PilotSection, type PilotTables } from '@/lib/pilot/load'

// Server-rendered article template for the 10-language pilot. Same content fields as the core article templates,
// without related-article rails, promo slots or other chrome.

type Render = (text: string) => React.ReactNode

/** Internal links stay in the pilot language only if that page exists in it; everything else goes to English. */
const localHref = (url: string, lang: PilotLang) => {
  const [path, hash] = url.split('#')
  const target = pilotLangsFor(path!).includes(lang) ? `/${lang}${path}` : path!
  return hash ? `${target}#${hash}` : target
}

const linkClass = 'text-primary font-medium hover:underline'

function inline(input: string, lang: PilotLang): React.ReactNode {
  // A source sentence may carry one unpaired ** (seen in a lead answer); drop it instead of printing it.
  let text = String(input)
  if (text.split('**').length % 2 === 0) { const i = text.lastIndexOf('**'); text = text.slice(0, i) + text.slice(i + 2) }
  return text.split(/(\*\*[\s\S]+?\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s,;)\]"]+)/g).map((part, i) => {
    if (!part) return null
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{inline(part.slice(2, -2), lang)}</strong>
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i} className="font-mono text-[0.9em] bg-gray-100 rounded px-1">{part.slice(1, -1)}</code>
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
    if (link) {
      const [, label, url] = link
      if (url!.startsWith('/')) return <a key={i} href={localHref(url!, lang)} className={linkClass}>{inline(label!, lang)}</a>
      if (url!.startsWith('#')) return <a key={i} href={url} className={linkClass}>{inline(label!, lang)}</a>
      return <a key={i} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>{inline(label!, lang)}</a>
    }
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className={`${linkClass} break-all`}>{part}</a>
    return <Fragment key={i}>{part}</Fragment>
  })
}

const anchorId = (s: PilotSection) => s.id ?? s.key

function Table({ columns, rows, r }: { columns: string[]; rows: string[][]; r: Render }) {
  return (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b-2 border-primary/20">
            {columns.map((c, i) => <th key={i} className="text-start p-2 sm:p-3 font-bold text-text-primary bg-primary/5 min-w-[130px] align-top">{r(c)}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-primary/10">
              {row.map((cell, j) => <td key={j} className="p-2 sm:p-3 text-text-secondary align-top">{r(cell || '—')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function markdownTable(lines: string[], r: Render) {
  const rows = lines.filter((l) => l.trim()).map((l) => l.split('|').map((c) => c.trim()).filter(Boolean))
  return <Table columns={rows[0]!} rows={rows.slice(2)} r={r} />
}

function Prose({ content, r }: { content: string | string[]; r: Render }) {
  return (
    <div className="space-y-4">
      {parseContentBlocks(content).map((b, i) => {
        if (b.type === 'h3') return <h3 key={i} className="text-base font-semibold text-text-primary mt-2">{r(b.text)}</h3>
        if (b.type === 'ul') return <ul key={i} className="list-disc ps-5 space-y-1.5 text-text-secondary leading-relaxed">{b.items.map((x, j) => <li key={j}>{r(x)}</li>)}</ul>
        if (b.type === 'table') return <Fragment key={i}>{markdownTable(b.lines, r)}</Fragment>
        return <p key={i} className="text-text-secondary leading-relaxed">{r(b.text)}</p>
      })}
    </div>
  )
}

function Bullets({ items, r }: { items: string[]; r: Render }) {
  return <ul className="list-disc ps-5 space-y-2 text-text-secondary text-sm">{items.map((x, i) => <li key={i}>{r(x)}</li>)}</ul>
}

// Same fallbacks as the core templates: some ranked-item links carry only a URL and a label.
function Affiliates({ links, lang, heading }: { links: NonNullable<PilotSection['affiliateLinks']>; lang: PilotLang; heading?: string }) {
  return (
    <div className="flex flex-wrap gap-2.5 my-4">
      {links.map((l, i) => <AffiliateLink key={i} url={l.url} productName={l.productName ?? (heading || l.label || 'Product')} productCategory={l.productCategory ?? 'product'} lang={lang} label={l.label} variant="button" />)}
    </div>
  )
}

function Section({ s, t, lang, r, tables }: { s: PilotSection; t: PilotLabels; lang: PilotLang; r: Render; tables: PilotTables | null }) {
  const h2 = s.title && !s.isTldr
  return (
    <section id={anchorId(s)} className="mt-8 scroll-mt-6">
      {h2 && <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">{r(s.title!)}</h2>}
      {s.content && <Prose content={s.content} r={r} />}
      {s.items && !s.isTldr && <div className="my-4"><Bullets items={s.items} r={r} /></div>}
      {s.numberedItems && (
        <ol className="list-decimal ps-5 space-y-2 my-4 text-text-secondary">
          {s.numberedItems.map((n, i) => (
            <li key={i}>{typeof n === 'string' ? r(n) : <><strong>{r(n.title)}</strong>{n.whyItMatters && <> {r(n.whyItMatters)}</>}</>}</li>
          ))}
        </ol>
      )}
      {s.snippetBlocks?.map((b, i) => (
        <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4 my-4">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{b.type === 'one-sentence' ? t.oneSentence : t.plainTerms}</p>
          <p className="text-text-secondary text-sm leading-relaxed">{r(b.text)}</p>
        </div>
      ))}
      {s.promptExamples?.map((e, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 my-4">
          <p className="text-xs font-bold uppercase tracking-widest mb-2 text-gray-600">{e.label}</p>
          <blockquote className="text-sm leading-relaxed italic text-text-secondary">{r(e.text)}</blockquote>
        </div>
      ))}
      {s.columns && s.rows && (s.itemHeadings ? (
        <div className="my-6 space-y-4">
          {s.rows.map((row, i) => (
            <div key={i} className="border border-primary/10 rounded-xl p-4">
              <h3 className="text-lg font-bold text-text-primary mb-2">{r(row[0] ?? '')}</h3>
              <dl className="text-sm text-text-secondary space-y-1.5">
                {s.columns!.slice(1).map((c, j) => (
                  <div key={j} className="flex flex-col sm:flex-row sm:gap-2"><dt className="font-semibold text-text-primary shrink-0 sm:w-32">{c}:</dt><dd>{r(row[j + 1] || '—')}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      ) : <Table columns={s.columns} rows={s.rows} r={r} />)}
      {tables?.section === s.key && tables.tables.map((g, i) => (
        <div key={i}>
          <h3 className="text-base font-semibold text-text-primary mt-4">{g.label}</h3>
          <Table columns={g.columns} rows={g.rows} r={r} />
        </div>
      ))}
      {s.subsections?.map((x, i) => (
        <div key={i} className="my-5">
          {x.title && <h3 className="text-lg font-bold text-text-primary mb-2">{r(x.title)}</h3>}
          {x.content && <Prose content={x.content} r={r} />}
          {(x.list ?? x.items) && <Bullets items={(x.list ?? x.items)!} r={r} />}
          {x.columns && x.rows && <Table columns={x.columns} rows={x.rows} r={r} />}
        </div>
      ))}
      {s.note && <p className="text-sm text-text-secondary leading-relaxed mt-4 italic">{r(s.note)}</p>}
      {s.codeBlock && <pre className="bg-gray-900 text-gray-100 text-xs leading-relaxed p-5 overflow-x-auto rounded-lg my-6"><code>{s.codeBlock}</code></pre>}
      {s.image && (
        <figure className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image} alt={s.imageAlt || s.imageCaption || s.title || ''} className="w-full rounded-lg border border-primary/20" loading="lazy" />
          {s.imageCaption && <figcaption className="text-sm text-text-secondary italic mt-3 text-center">{s.imageCaption}</figcaption>}
        </figure>
      )}
      {s.callouts?.map((c, i) => (
        <div key={i} className={`border rounded-lg p-4 my-4 ${c.type === 'warning' ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'}`}>
          <p className="text-text-secondary text-sm"><span className="font-semibold">{t[(c.type in t ? c.type : 'note') as keyof PilotLabels]}:</span> {r(c.text)}</p>
        </div>
      ))}
      {s.affiliateLinks && <Affiliates links={s.affiliateLinks} lang={lang} />}
      {s.rankedItems?.map((item, i) => {
        const heading = item.title ?? item.name ?? ''
        const body = item.content ?? item.verdict
        return (
          <div key={i} className="border border-primary/15 rounded-xl p-5 my-5">
            <h3 className="font-bold text-text-primary text-lg">{item.rank !== undefined && `${item.rank}. `}{r(heading)}</h3>
            {item.tagline && <p className="text-sm text-text-secondary italic mb-2">{r(item.tagline)}</p>}
            {body && <p className="text-text-secondary leading-relaxed text-sm mb-3">{r(body)}</p>}
            <div className="grid sm:grid-cols-2 gap-4">
              {item.pros?.length ? <div><p className="text-xs font-bold uppercase text-green-600 mb-1.5">{t.pros}</p><Bullets items={item.pros} r={r} /></div> : null}
              {item.cons?.length ? <div><p className="text-xs font-bold uppercase text-orange-600 mb-1.5">{t.cons}</p><Bullets items={item.cons} r={r} /></div> : null}
            </div>
            {item.affiliateLinks && <Affiliates links={item.affiliateLinks} lang={lang} heading={heading} />}
          </div>
        )
      })}
      {s.links && (
        <ul className="my-4 space-y-2 text-sm text-text-secondary">
          {s.links.map((l, i) => <li key={i}>{r(`[${l.title}](${l.url})`)}{l.description && <> — {r(l.description)}</>}</li>)}
        </ul>
      )}
      {s.faqs?.map((f, i) => (
        <div key={i} className="my-4">
          <h3 className="font-semibold text-text-primary mb-1">{r(f.q)}</h3>
          <p className="text-text-secondary leading-relaxed">{r(f.a)}</p>
        </div>
      ))}
    </section>
  )
}

/** Markdown → plain text, for JSON-LD. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|`/g, '')

export function PilotArticle({ lang, path }: { lang: PilotLang; path: string }) {
  if (!PILOT_ARTICLES[path]?.includes(lang)) notFound()
  const { meta, sections: raw } = loadPilotDoc(lang, path)
  const t = PILOT_LABELS[lang]
  const r: Render = (text) => inline(text, lang)
  const tables = loadPilotTables(path)
  // The app table is data: names and prices come from the data file, its short words from meta.tableWords.
  const words = new Map(meta.tableWords?.map((w) => [w.en, w.text]))
  const tr = (s: string) => words.get(s) ?? s
  const translated: PilotTables | null = tables && { section: tables.section, tables: tables.tables.map((g) => ({ label: tr(g.label), columns: g.columns.map(tr), rows: g.rows.map((row) => row.map(tr)) })) }

  const date = (iso: string) => new Date(iso).toLocaleDateString(PILOT_LANGS[lang].dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
  const url = pilotUrl(lang, path)
  const tldr = raw.find((s) => s.isTldr && s.items)
  const sections = raw.filter((s) => s !== tldr)
  const faqs = raw.flatMap((s) => s.faqs ?? [])
  const inLanguage = PILOT_LANGS[lang].htmlLang
  const qa = meta.quickAnswerTop
  const graph = [
    { '@type': 'TechArticle', '@id': `${url}#article`, headline: meta.title, description: meta.metaDescription, inLanguage, mainEntityOfPage: url, datePublished: meta.publishDate, dateModified: meta.dateModified, author: authorRef(), publisher: { '@id': 'https://www.promptquorum.com/#organization' }, ...(meta.heroImage ? { image: `https://www.promptquorum.com${meta.heroImage}` } : {}) },
    authorPerson(),
    { '@type': 'Organization', '@id': 'https://www.promptquorum.com/#organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: 'https://www.promptquorum.com/logo.svg' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.home, item: 'https://www.promptquorum.com' }, { '@type': 'ListItem', position: 2, name: meta.title, item: url }] },
    ...(faqs.length ? [{ '@type': 'FAQPage', inLanguage, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) }] : []),
  ]
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />
      <h1 className="text-2xl sm:text-4xl font-bold text-text-primary mb-3 leading-tight">{meta.title}</h1>
      <p className="text-sm text-text-secondary mb-6">
        {t.published}: <time dateTime={meta.publishDate}>{date(meta.publishDate)}</time> · {t.updated}: <time dateTime={meta.dateModified}>{date(meta.dateModified)}</time>
        <br />
        {t.author}: <a href={AUTHOR_PATH} rel="author" className={linkClass}>{AUTHOR_NAME}</a> · {t.authorRole}
      </p>
      {meta.leadAnswerBlock && <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl px-5 py-4 mb-4"><p className="text-text-primary font-semibold leading-relaxed">{r(meta.leadAnswerBlock)}</p></div>}
      {tldr && (
        <div id={anchorId(tldr)} className="bg-primary/5 border border-primary/20 rounded-xl p-5 my-4 key-takeaways">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">{t.keyTakeaways}</p>
          <Bullets items={tldr.items!} r={r} />
        </div>
      )}
      {meta.affiliateDisclosure && <p className="affiliate-disclosure text-xs text-text-secondary bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 mb-6">{hasMonetisedAffiliateLinks(raw) ? t.commission : t.disclosure}</p>}
      {meta.intro && <p className="text-lg text-text-secondary leading-relaxed mb-6 article-intro">{r(meta.intro)}</p>}
      {qa?.question && (
        <div className="border border-primary/20 rounded-xl p-5 mb-6">
          <p className="font-bold text-text-primary mb-2">{r(qa.question)}</p>
          {qa.answer && <p className="text-text-secondary leading-relaxed mb-2">{r(qa.answer)}</p>}
          {qa.bullets && <Bullets items={qa.bullets} r={r} />}
        </div>
      )}
      {meta.staleBanner && (
        <div role="alert" className="rounded-xl border-2 border-red-600 bg-red-50 p-4 mb-6 text-sm text-red-900">
          <span className="font-extrabold uppercase">{meta.staleBanner.label}</span> {r(meta.staleBanner.body)}
        </div>
      )}
      {meta.quickAnswer && (
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-6">
          {meta.quickAnswer.title && <h2 className="text-xl font-bold text-text-primary mb-3">{r(meta.quickAnswer.title)}</h2>}
          {meta.quickAnswer.intro && <p className="text-text-secondary text-sm mb-3">{r(meta.quickAnswer.intro)}</p>}
          {meta.quickAnswer.bullets && <Bullets items={meta.quickAnswer.bullets} r={r} />}
          {meta.quickAnswer.footer && <p className="text-text-secondary text-sm mt-3">{r(meta.quickAnswer.footer)}</p>}
        </div>
      )}
      {meta.heroImage && (
        <figure className="mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={meta.heroImage} alt={meta.title} width={1200} height={675} className="w-full h-auto rounded-xl" />
        </figure>
      )}
      <nav className="mb-8 bg-primary/5 border border-primary/20 rounded-lg p-5">
        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">{t.toc}</p>
        <ol className="list-decimal ps-5 space-y-1.5">
          {sections.filter((s) => s.title && !s.isTldr).map((s) => <li key={s.key}><a href={`#${anchorId(s)}`} className="text-sm text-primary hover:underline">{plain(s.title!)}</a></li>)}
        </ol>
      </nav>
      {sections.map((s) => <Section key={s.key} s={s} t={t} lang={lang} r={r} tables={translated} />)}
    </article>
  )
}
