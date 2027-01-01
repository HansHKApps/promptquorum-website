// Builds src/lib/power-local-llm/inbound-links.json: source slug -> review paths to link from it.
// Targets: scripts/review-improve/pages.csv. Sources: older reviews with GSC clicks, and best-of pages.
// Usage: node scripts/review-improve/gen-inbound.mjs <gsc-pages.json> (gsc tool output, dimension page)
import fs from 'node:fs'
const L = 'src/lib/power-local-llm'
const targets = fs.readFileSync('scripts/review-improve/pages.csv', 'utf8').trim().split('\n').slice(1)
  .map((l) => { const c = l.split(','); return { rank: +c[0], path: c[2], slug: c[2].split('/').pop(), published: c[4] } })
const gsc = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).rows
const clicks = {}
for (const r of gsc) {
  const p = r.keys[0].replace(/^https?:\/\/(www\.)?promptquorum\.com/, '').split(/[?#]/)[0].replace(/^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/, '')
  clicks[p] = (clicks[p] || 0) + r.clicks
}
const cats = {}, names = {}
for (const f of fs.readdirSync(`${L}/apps`)) {
  const s = fs.readFileSync(`${L}/apps/${f}`, 'utf8')
  const rs = s.match(/reviewSlug:\s*['"]([^'"]+)['"]/)?.[1]
  const c = s.match(/categories:\s*\[([^\]]*)\]/)?.[1]
  const n = s.match(/\bname:\s*(['"])((?:\\.|(?!\1).)*)\1/)?.[2]
  if (rs && c) { cats[rs] = c.match(/[a-z0-9-]+/g) || []; names[rs] = n?.replace(/\\(.)/g, '$1') }
}
// Same top-level category group counts as weak relevance.
const groupSrc = fs.readFileSync(`${L}/apps/categories.ts`, 'utf8').split('export const CATEGORY_GROUPS')[1].split('export const INTERFACE_LABEL')[0]
const group = {}
for (const m of groupSrc.matchAll(/key: '([a-z0-9-]+)', subs: \[([^\]]*)\]/g)) for (const c of m[2].match(/[a-z0-9-]+/g) || []) group[c] = m[1]
// Pages whose content must not change: protected, SEO holdout "hold", and both sides of the title test.
const blocked = new Set()
for (const p of JSON.parse(fs.readFileSync('docs/tests/protected-pages.json', 'utf8')).pages) blocked.add(p.path)
for (const p of JSON.parse(fs.readFileSync('src/data/seo-holdout.json', 'utf8')).pairs) blocked.add(p.hold)
for (const m of fs.readFileSync('docs/tests/name-search-titles.md', 'utf8').matchAll(/\/?(?:power-local-llm\/)?([a-z0-9-]+-review)\b/g)) blocked.add(`/power-local-llm/${m[1]}`)
// Redirected paths never render, so links placed on them would be invisible.
for (const m of fs.readFileSync('next.config.ts', 'utf8').matchAll(/(?:\[\s*|source:\s*)['"](\/power-local-llm\/[a-z0-9-]+)['"]/g)) blocked.add(m[1])
const targetSet = new Set(targets.map((t) => t.slug))
const sources = []
for (const f of fs.readdirSync(`${L}/articles`)) {
  const slug = f.replace(/\.ts$/, ''), path = `/power-local-llm/${slug}`
  if (blocked.has(path) || targetSet.has(slug)) continue
  if (slug.startsWith('best-')) {
    const s = fs.readFileSync(`${L}/articles/${f}`, 'utf8')
    const linked = [...new Set([...s.matchAll(/\/power-local-llm\/([a-z0-9-]+-review)\b/g)].map((m) => m[1]))]
    const w = {}
    for (const l of linked) for (const c of cats[l] || []) w[c] = (w[c] || 0) + 1
    sources.push({ slug, kind: 'best', w, linked: new Set(linked), clicks: clicks[path] || 0, cap: 32 })
  } else if (slug.endsWith('-review') && cats[slug] && (clicks[path] || 0) > 0) {
    const w = {}; cats[slug].forEach((c, i) => { w[c] = i ? 1 : 2 })
    sources.push({ slug, kind: 'review', w, linked: new Set(), clicks: clicks[path], cap: 14 })
  }
}
const out = Object.fromEntries(sources.map((s) => [s.slug, []]))
const inbound = Object.fromEntries(targets.map((t) => [t.slug, []]))
const score = (s, tc) => 0.1 * Object.keys(s.w).filter((c) => tc.some((t) => group[t] === group[c])).length + tc.reduce((a, c, i) => a + (s.w[c] ? (i ? 1 : 3) * (s.kind === 'best' ? Math.min(s.w[c], 6) : s.w[c]) : 0), 0)
// Round-robin so the highest-ranked targets get the strongest sources and nobody is left short.
for (let round = 0; round < 6; round++) {
  for (const t of targets) {
    const tc = cats[t.slug] || []
    const want = round % 2 === 0 ? 'best' : 'review'
    const pick = (kind, relevantOnly) => sources
      .filter((s) => (!kind || s.kind === kind) && out[s.slug].length < s.cap && !inbound[t.slug].includes(s.slug))
      .map((s) => ({ s, v: score(s, tc) }))
      .filter((x) => !relevantOnly || x.v > 0)
      .sort((a, b) => b.v - a.v || out[a.s.slug].length - out[b.s.slug].length || b.s.clicks - a.s.clicks)[0]?.s
    if (inbound[t.slug].length > round) continue
    const s = pick(want, true) || pick(null, true)
    if (s) { out[s.slug].push(t.slug); inbound[t.slug].push(s.slug) }
  }
}
let sibling = 0
// Top-up pass for targets still short: same category or group only, with a higher cap.
for (const t of targets) {
  const tc = cats[t.slug] || []
  const more = sources.filter((s) => !inbound[t.slug].includes(s.slug) && out[s.slug].length < (s.kind === 'best' ? 45 : 22) && score(s, tc) > 0)
    .sort((a, b) => score(b, tc) - score(a, tc) || out[a.slug].length - out[b.slug].length)
  for (const s of more) { if (inbound[t.slug].length >= 5) break; out[s.slug].push(t.slug); inbound[t.slug].push(s.slug) }
}
// Last pass: same-category sibling reviews among the targets themselves, where older pages do not exist.
for (const t of targets) {
  const tc = cats[t.slug] || []
  const sibs = targets.filter((o) => o.slug !== t.slug && !blocked.has(o.path) && (cats[o.slug] || []).some((c) => tc.includes(c) || group[c] === group[tc[0]]) && !inbound[t.slug].includes(o.slug))
    .sort((a, b) => ((cats[b.slug].includes(tc[0]) ? 1 : 0) - (cats[a.slug].includes(tc[0]) ? 1 : 0)) || (out[a.slug]?.length || 0) - (out[b.slug]?.length || 0) || a.rank - b.rank)
  for (const o of sibs) { if (inbound[t.slug].length >= 5) break; (out[o.slug] ||= []).push(t.slug); inbound[t.slug].push(o.slug); sibling++ }
}
const pathOf = Object.fromEntries(targets.map((t) => [t.slug, t.path]))
const data = {}
for (const [src, list] of Object.entries(out)) if (list.length) data[src] = list.map((t) => ({ h: pathOf[t], n: names[t] || t.replace(/-review$/, '') }))
fs.writeFileSync(`${L}/inbound-links.json`, JSON.stringify(data) + '\n')
const counts = targets.map((t) => inbound[t.slug].length)
const short = targets.filter((t) => inbound[t.slug].length < 5)
console.log({ sources: sources.length, best: sources.filter((s) => s.kind === 'best').length, used: Object.keys(data).length, targets: targets.length,
  min: Math.min(...counts), short: short.length, siblingLinks: sibling, noRecord: targets.filter((t) => !cats[t.slug]).length, noBest: targets.filter((t) => !inbound[t.slug].some((s) => s.startsWith('best-'))).length })
console.log(short.slice(0, 20).map((t) => `${t.slug}:${(cats[t.slug] || []).join('|')}:${inbound[t.slug].length}`).join(' '))
