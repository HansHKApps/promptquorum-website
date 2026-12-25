#!/usr/bin/env node
/**
 * Automatic SEO change log.
 *
 * Reads what actually changed in the article files between a base commit (the build that was live)
 * and HEAD, and writes one change-log entry per changed page (per locale), so every page update is
 * measurable without anyone remembering to run `seo:log`.
 *
 *   node scripts/seo-autolog.mjs --base <sha> [--head HEAD] [--write] [--no-dedupe]
 *
 * What counts as a change: title, seoTitle, metaDescription, or the FAQ list of a locale block in
 * src/lib/<cluster>/articles/<slug>.ts. Prose edits are not logged (they are not SEO-snippet changes).
 * The files are read with the TypeScript parser (no code is executed).
 *
 * Entries are written as pending (deployedAt: null, baseline: null):
 *   - `seo-log-change.mjs --mark-deployed --all-pending --date <today>` starts the 14/28-day clock
 *     (the deploy workflow does this right after this script).
 *   - `seo-baseline-fill.mjs` fills the baseline from GSC history (the 28 days before the change).
 *
 * De-duplication: if a page already has an entry dated after the base commit (hand-logged with
 * seo:log), it is skipped, so nothing is logged twice. --no-dedupe disables that for testing.
 * New article files are not logged (nothing to compare against).
 * Dry run unless --write.
 */
import { parseDifferentiation } from './article-differentiation.mjs'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const ts = require('typescript')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const CHANGELOG_PATH = path.join(ROOT, 'src/data/seo-changelog.json')
const argv = process.argv.slice(2)
const val = (n) => {
  const i = argv.indexOf(`--${n}`)
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : undefined
}
const has = (n) => argv.includes(`--${n}`)

const base = val('base')
const head = val('head') ?? 'HEAD'
if (!base) {
  console.log('seo-autolog: no --base commit given (live commit unknown). Nothing logged.')
  process.exit(0)
}

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
try { git('cat-file', '-e', `${base}^{commit}`) } catch {
  console.log(`seo-autolog: base commit ${base} is not in history. Nothing logged.`)
  process.exit(0)
}

const FIELDS = ['title', 'seoTitle', 'metaDescription']
const LOCALES = new Set(['en', 'ar', 'de', 'es', 'fr', 'hi', 'ja', 'ko', 'pt', 'zh'])

function unwrap(n) {
  while (n && (ts.isAsExpression(n) || ts.isParenthesizedExpression(n) || ts.isSatisfiesExpression?.(n) || ts.isTypeAssertionExpression(n))) n = n.expression
  return n
}
const nameOf = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : null)
const textOf = (n) => {
  n = unwrap(n)
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text
  return n.getText().replace(/\s+/g, ' ')
}
function collectFaqs(node, out) {
  ts.forEachChild(node, (c) => {
    if (ts.isPropertyAssignment(c) && nameOf(c) === 'faqs') {
      const arr = unwrap(c.initializer)
      if (ts.isArrayLiteralExpression(arr)) for (const el of arr.elements) out.push(el.getText().replace(/\s+/g, ' '))
    }
    collectFaqs(c, out)
  })
}
function parseArticle(src) {
  const sf = ts.createSourceFile('article.ts', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  let obj = null
  sf.forEachChild((n) => {
    if (!ts.isVariableStatement(n)) return
    for (const d of n.declarationList.declarations) {
      if (d.name.getText() === 'article' && d.initializer) obj = unwrap(d.initializer)
    }
  })
  const res = {}
  if (!obj || !ts.isObjectLiteralExpression(obj)) return res
  for (const p of obj.properties) {
    const loc = ts.isPropertyAssignment(p) ? nameOf(p) : null
    if (!loc || !LOCALES.has(loc)) continue
    const block = unwrap(p.initializer)
    if (!ts.isObjectLiteralExpression(block)) continue
    const rec = { faqs: [] }
    for (const q of block.properties) {
      const n = ts.isPropertyAssignment(q) ? nameOf(q) : null
      if (n && FIELDS.includes(n)) rec[n] = textOf(q.initializer)
    }
    collectFaqs(block, rec.faqs)
    res[loc] = rec
  }
  return res
}

const diff = git('diff', '--name-status', '--no-renames', base, head, '--', 'src/lib/*/articles/*.ts').split('\n').filter(Boolean)
const baseDate = new Date(git('log', '-1', '--format=%cI', base).trim())
const data = JSON.parse(fs.readFileSync(CHANGELOG_PATH, 'utf8'))
const slugKey = (s) => '/' + String(s).replace(/^\/+|\/+$/g, '')
const alreadyLogged = new Set()
if (!has('no-dedupe')) {
  for (const e of data) if (new Date(e.date) > baseDate) alreadyLogged.add(slugKey(e.slug))
}

const short = (s) => String(s).replace(/\s+/g, ' ').slice(0, 400)
const newEntries = []
let filesSeen = 0, skippedLogged = 0, parseFailures = 0
for (const line of diff) {
  const [status, file] = line.split('\t')
  if (status !== 'M') continue
  const m = file.match(/^src\/lib\/([^/]+)\/articles\/([^/]+)\.ts$/)
  if (!m) continue
  filesSeen++
  let before, after
  try {
    before = parseArticle(git('show', `${base}:${file}`))
    after = parseArticle(git('show', `${head}:${file}`))
  } catch (e) { parseFailures++; console.error(`! could not parse ${file}: ${e.message}`); continue }
  for (const loc of Object.keys(after)) {
    const a = after[loc], b = before[loc]
    if (!b) continue // locale newly added: nothing to compare
    const fields = []
    for (const f of FIELDS) if ((b[f] ?? '') !== (a[f] ?? '')) fields.push({ field: f, old: short(b[f] ?? ''), new: short(a[f] ?? '') })
    if (JSON.stringify(b.faqs) !== JSON.stringify(a.faqs)) {
      const changed = a.faqs.filter((x) => !b.faqs.includes(x)).length
      fields.push({ field: 'faqs', old: `${b.faqs.length} FAQ item(s)`, new: `${a.faqs.length} FAQ item(s), ${changed} new or reworded` })
    }
    if (!fields.length) continue
    const slug = (loc === 'en' ? '' : `/${loc}`) + `/${m[1]}/${m[2]}`
    if (alreadyLogged.has(slugKey(slug))) { skippedLogged++; continue }
    const angle = parseDifferentiation(git('show', `${head}:${file}`)).nugget?.angle
    newEntries.push({
      id: crypto.randomUUID(),
      slug,
      date: new Date().toISOString(),
      fields,
      ...(angle ? { angle } : {}),
      reason: `Auto-logged from article diff ${base.slice(0, 9)}..${head === 'HEAD' ? 'HEAD' : head.slice(0, 9)}. Baseline is filled later from GSC history (seo-baseline-fill).`,
      baseline: null,
      deployedAt: null,
    })
  }
}

// Randomised holdout (seo-holdout.mjs): warn when a page that must stay untouched was changed.
try {
  const ho = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/seo-holdout.json'), 'utf8'))
  const held = new Set(ho.pairs.map((x) => x.hold))
  const grp = (slug) => '/' + slug.replace(/^\//, '').replace(/^(ar|de|es|fr|hi|ja|ko|pt|zh)\//, '')
  const hit = [...new Set(newEntries.map((e) => grp(e.slug)).filter((g) => held.has(g)))]
  if (hit.length) console.log(`WARNING: ${hit.length} changed page group(s) are in the HOLD group of the holdout test (do not edit until the test ends): ${hit.join(', ')}`)
} catch { /* no holdout file */ }
const byField = {}
for (const e of newEntries) for (const f of e.fields) byField[f.field] = (byField[f.field] ?? 0) + 1
console.log(`seo-autolog ${base.slice(0, 9)}..${head}: ${filesSeen} changed article file(s), ${newEntries.length} page entr${newEntries.length === 1 ? 'y' : 'ies'} to log, ${skippedLogged} already logged by hand, ${parseFailures} parse failure(s).`)
if (newEntries.length) console.log('Fields:', JSON.stringify(byField))
if (!has('write')) {
  for (const e of newEntries.slice(0, 12)) console.log(`  ${e.slug}  [${e.fields.map((f) => f.field).join(', ')}]`)
  if (newEntries.length > 12) console.log(`  … and ${newEntries.length - 12} more`)
  console.log('(dry run — add --write to store)')
} else if (newEntries.length) {
  data.push(...newEntries)
  fs.writeFileSync(CHANGELOG_PATH, JSON.stringify(data, null, 2))
  console.log('Written to src/data/seo-changelog.json (pending: the deploy step marks them live).')
}
