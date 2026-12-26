#!/usr/bin/env node
/**
 * PAGE_UPDATER.md Step 0.6: every statement already on a page is re-checked in a refresh.
 * A new dateModified says "this page was checked", so it needs a claim-check file that covers
 * every checkable sentence of the EN block, whether or not the run touched it.
 *
 *   node scripts/claim-recheck.mjs init  <article.ts>        write/update the list to fill in
 *   node scripts/claim-recheck.mjs check <article.ts> ...    exit 1 while anything is open
 *   node scripts/claim-recheck.mjs check --changed[=ref]     articles that differ from ref (origin/main)
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { braceBlock, CLUSTERS, REQUIRED_FROM, latestDateModified } from './article-differentiation.mjs'

export const CLAIM_DIR = 'docs/seo-tracking/claim-checks'

const CHECKABLE = /\d|compan|funded|independent|maintain|developer|publish|\bteam\b|\bfree\b|\bpaid\b|pric|subscri|purchase|licen[cs]|open[- ]source|closed[- ]source|\bno\b|\bnot\b|\bonly\b|without|never|offline|local|cloud|account|privacy|\bdata\b|telemetry|support|include|ships|available|platform|latest|current|recent/i
// Sentences that can never be passed as "opinion": they state a fact somebody else can check.
const HARD_FACT = /\d|compan|funded|developer|publish|\bteam\b|\bfree\b|\bpaid\b|pric|subscri|purchase|licen[cs]|open[- ]source|closed[- ]source|account|privacy|\bdata\b|telemetry/i
// Owner-approved 2026-12-26: a bare list number ("1.", "10)") or a heading of 2-3 Capitalised Words with no digit or symbol, or a one-sentence disclosure that starts 'PromptQuorum has not confirmed/verified/tested/audited/checked' (no currency or percent sign, no '#', no table pipe; it states a limit of our own work, not a fact about a product). Extended with owner approval 2026-12-26 ("Team Features") carries no fact, so it may be marked opinion.
const LABEL_ONLY = /^(?:\d{1,2}[.)]|[A-Z][a-z-]+(?: [A-Z][a-z-]+){1,2}|PromptQuorum has not (?:confirmed|verified|tested|audited|checked|compared|re-checked)[^#|$%]{0,200})$/
const SKIP_KEYS = new Set(['audience', 'audienceType', 'targetKeywords', 'query_intent', 'originalSource', 'heroImage', 'image', 'url', 'anchor', 'id', 'slug', 'theme'])

export const norm = (s) => s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim().toLowerCase()

function enBlock(src) {
  // Files indent the article object differently; the article is the largest `en: {…}` near the margin.
  const blocks = [...src.matchAll(/(?:^ {0,4}|= \{ )["']?en["']?\s*:\s*\{/gm)].map((m) => braceBlock(src, m.index + m[0].length - 1) ?? '')
  return blocks.sort((x, y) => y.length - x.length)[0] || null
}

/** String literals of a block, with the object key in front of each (if any). Comments are skipped. */
function strings(block) {
  const out = []
  for (let i = 0; i < block.length; i++) {
    const c = block[i]
    if (c === '/' && block[i + 1] === '/') { const n = block.indexOf('\n', i); i = n < 0 ? block.length : n; continue }
    if (c === '/' && block[i + 1] === '*') { const n = block.indexOf('*/', i + 2); i = n < 0 ? block.length : n + 1; continue }
    if (c !== "'" && c !== '"' && c !== '`') continue
    let j = i + 1
    while (j < block.length && block[j] !== c) j += block[j] === '\\' ? 2 : 1
    const key = block.slice(Math.max(0, i - 60), i).match(/(\w+)["']?\s*:\s*$/)?.[1]
    if (block.slice(j + 1, j + 3).trimStart()[0] !== ':') out.push({ key, value: block.slice(i + 1, j).replace(/\$\{[^}]*\}/g, '{n}').replace(/\\n/g, ' ').replace(/\\(.)/g, '$1') })
    i = j
  }
  return out
}

/** Every sentence or table cell of the EN block that states something checkable. */
export function extractClaims(src) {
  let block = enBlock(src)
  if (!block) return null
  const nugget = block.match(/["']?nugget["']?\s*:\s*\{/)
  if (nugget) block = block.replace(braceBlock(block, nugget.index + nugget[0].length - 1), '{}')
  const seen = new Map()
  for (const { key, value } of strings(block)) {
    if (SKIP_KEYS.has(key) || /^(https?:|\/)\S*$/.test(value) || !/\s/.test(value.trim())) continue
    for (const part of value.split(/(?<=[.!?])\s+(?=[A-Z"'*[(])/)) {
      const s = part.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
      if (s.endsWith('?') || !CHECKABLE.test(s) || (s.length < 12 && !/\d/.test(s))) continue
      seen.set(norm(s), s)
    }
  }
  return [...seen.values()]
}

export function claimFile(file) {
  const [, , cluster, , name] = file.split('/')
  return `${CLAIM_DIR}/${cluster}--${name.replace(/\.ts$/, '')}.md`
}

const cell = (s) => s.replace(/\|/g, '\\|')

export function parseClaimFile(text) {
  const rows = text.split('\n').filter((l) => /^\|\s*\d+\s*\|/.test(l)).map((l) => {
    const [, , claim, source, result] = l.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'))
    return { claim: claim ?? '', source: source ?? '', result: (result ?? '').toLowerCase() }
  })
  return {
    checked: text.match(/^Checked:\s*(\d{4}-\d{2}-\d{2})/m)?.[1] ?? null,
    numberOnly: /^Mode:\s*number-only/m.test(text),
    ownerApproval: /^Owner approval:\s*\S.*\d{4}-\d{2}-\d{2}/m.test(text),
    publisher: text.match(/^Publisher:\s*([^|\n]*)\|\s*(https?:\/\/\S+)/m),
    rows,
  }
}

const external = (u) => /^https?:\/\/\S+/.test(u) && !/promptquorum\.com/.test(u)

export function problemsFor({ src, claimText, slug, numberOnlyOk = true }) {
  const claims = extractClaims(src)
  if (!claims) return ['no EN block found']
  if (!claimText) return ['no claim-check file (Step 0.6: run claim-recheck.mjs init, then verify each line)']
  const f = parseClaimFile(claimText)
  const out = []
  const modified = latestDateModified(src)
  if (!f.checked) out.push("claim-check file has no 'Checked: YYYY-MM-DD' line")
  else if (modified && f.checked < modified) out.push(`claims checked ${f.checked}, page dated ${modified}: check them again`)
  if (f.numberOnly) return numberOnlyOk ? out : [...out, "'Mode: number-only' but words changed, not only numbers"]
  if (/-review(-|$)/.test(slug) && !(f.publisher && f.publisher[1].trim() && external(f.publisher[2]))) {
    out.push("no 'Publisher: <name> | <url>' line (store seller field, privacy policy or imprint)")
  }
  const covered = new Set()
  const present = new Set(claims.map(norm))
  for (const [i, r] of f.rows.entries()) {
    const n = `row ${i + 1} "${r.claim.slice(0, 60)}"`
    if (r.result === 'removed') {
      if (present.has(norm(r.claim))) out.push(`${n}: marked removed but still on the page`)
      continue
    }
    if (r.result === 'owner-reviewed') {
      if (!f.ownerApproval) { out.push(`${n}: 'owner-reviewed' needs an 'Owner approval: <name> <YYYY-MM-DD>' line in the claim file`); continue }
      covered.add(norm(r.claim)); continue
    }
    if (!['confirmed', 'changed', 'opinion'].includes(r.result)) continue
    if (r.result === 'opinion') {
      if (!LABEL_ONLY.test(r.claim.trim()) && HARD_FACT.test(r.claim)) { out.push(`${n}: states a checkable fact, cannot be passed as opinion`); continue }
    } else if (!external(r.source)) { out.push(`${n}: needs a source URL outside promptquorum.com`); continue }
    covered.add(norm(r.claim))
  }
  const open = claims.filter((c) => !covered.has(norm(c)))
  if (open.length) out.push(`${open.length} of ${claims.length} statement(s) not checked, first: "${open[0].slice(0, 90)}"`)
  return out
}

export function template(file, src, previous) {
  const old = previous ? parseClaimFile(previous) : null
  const kept = new Map((old?.rows ?? []).map((r) => [norm(r.claim), r]))
  const claims = extractClaims(src)
  if (!claims) throw new Error(`${file}: no EN block found`)
  const rows = claims.map((c, i) => {
    const k = kept.get(norm(c))
    return `| ${i + 1} | ${cell(c)} | ${cell(k?.source ?? '')} | ${k?.result ?? ''} |`
  })
  const publisher = old?.publisher ? `${old.publisher[1].trim()} | ${old.publisher[2]}` : ''
  return `# Claim check: ${claimFile(file).split('/').pop().replace('.md', '')}

Checked:
Publisher: ${publisher}

Result per line: confirmed / changed (the line holds the new text) / removed / opinion (our own judgement, no facts in it).
Source: the primary page read in this run. Lines kept from an earlier run must be read again before you fill in the date.

| # | Statement on the page (EN) | Source | Result |
|---|---|---|---|
${rows.join('\n')}
`
}

/** True when the article differs from `ref` in digits only. Unknown (no git, shallow clone) counts as true. */
export function digitsOnly(file, root, ref = 'origin/main') {
  let diff
  try {
    diff = execFileSync('git', ['diff', '-U0', ref, '--', file], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch { return true }
  const side = (sign) => diff.split('\n').filter((l) => l.startsWith(sign) && !l.startsWith(sign.repeat(3)))
    .map((l) => l.slice(1).replace(/\d[\d.,]*/g, '#')).sort().join('\n')
  return side('-') === side('+')
}

/** An update, not a first publication: the page is dated after the day it was published. */
export function isUpdate(src) {
  const published = src.match(/\bpublishDate["']?\s*:\s*["'](\d{4}-\d{2}-\d{2})/)?.[1]
  const modified = latestDateModified(src)
  return !!modified && (!published || modified > published)
}

export function claimProblems(file, root, ref) {
  const src = fs.readFileSync(path.join(root, file), 'utf8')
  if (!isUpdate(src)) return []
  const at = path.join(root, claimFile(file))
  return problemsFor({ src, claimText: fs.existsSync(at) ? fs.readFileSync(at, 'utf8') : '', slug: path.basename(file, '.ts'), numberOnlyOk: digitsOnly(file, root, ref) })
}

const isArticle = (f) => new RegExp(`^src/lib/(${CLUSTERS.join('|')})/articles/[^/]+\\.ts$`).test(f)

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [cmd, ...rest] = process.argv.slice(2)
  const root = process.cwd()
  const changed = rest.find((a) => a.startsWith('--changed'))
  const ref = changed?.split('=')[1] ?? 'origin/main'
  const files = changed
    ? execFileSync('git', ['diff', '--name-only', '--diff-filter=AMR', `${ref}...HEAD`], { cwd: root, encoding: 'utf8' }).split('\n').filter(isArticle)
    : rest.map((f) => path.relative(root, path.resolve(f)))
  if (cmd === 'init' && files.length) {
    for (const file of files) {
      const at = path.join(root, claimFile(file))
      fs.mkdirSync(path.dirname(at), { recursive: true })
      fs.writeFileSync(at, template(file, fs.readFileSync(path.join(root, file), 'utf8'), fs.existsSync(at) ? fs.readFileSync(at, 'utf8') : ''))
      console.log('wrote ' + claimFile(file))
    }
  } else if (cmd === 'check') {
    let bad = 0
    let n = 0
    for (const file of files) {
      const src = fs.readFileSync(path.join(root, file), 'utf8')
      if (!isUpdate(src) || latestDateModified(src) < REQUIRED_FROM) continue
      n++
      for (const p of claimProblems(file, root, ref)) { bad++; console.error(`INCOMPLETE ${file}: ${p}`) }
    }
    if (bad) process.exit(1)
    console.log(`claim re-check: ${n} article(s) ok (required from dateModified ${REQUIRED_FROM})`)
  } else {
    console.error('usage: claim-recheck.mjs init <article.ts> | check <article.ts…> | check --changed[=ref]')
    process.exit(2)
  }
}
