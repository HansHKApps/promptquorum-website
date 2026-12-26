#!/usr/bin/env node
/**
 * Status sweep (owner approval 2026-12-26, item 11 of the coding-assistant consistency fix).
 *
 * Problem: a refresh adds an "Update:" note (X renamed / discontinued / closed) but leaves the old
 * name, price or "maintained" claim in the title, table, matrix, FAQs, setup steps and captions of
 * all 9 locales. Existing checks only look at changed lines.
 *
 * This check scans the WHOLE article file (every locale) for every product in
 * scripts/status-sweep-registry.json:
 *   FAIL  hard patterns (old-name-only titles/links, dead plans, "maintained" claims, outdated versions)
 *   WARN  bare mentions of a renamed product that carry neither the new name nor a "formerly" marker
 *   DETECT (with --detect[=ref]) status sentences newly added in the diff (renamed / discontinued /
 *          closed / joining ...) whose product is not in the registry: prints "add a registry entry".
 *
 *   node scripts/status-sweep.mjs <article.ts> ...
 *   node scripts/status-sweep.mjs --changed[=origin/main] [--detect]
 *   Exit 1 on any FAIL, or on a DETECT hit when --strict-detect is given.
 * Allow a deliberate exception in the registry "allow" list: { file, id, re?, reason (25+ chars) }.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/status-sweep-registry.json'), 'utf8'))
const FORMERLY = new RegExp(reg.formerlyMarkers, 'i')
const NEG = new RegExp(reg.negators, 'i')

function localeOf(lines, i) {
  for (let k = i; k >= 0; k--) { const m = lines[k].match(/^ {2}(en|es|ar|pt|de|fr|ja|zh|ko): \{$/); if (m) return m[1] }
  return '?'
}
const allowed = (file, id, text) => (reg.allow || []).some((a) => file.endsWith(a.file) && a.id === id && (!a.re || new RegExp(a.re).test(text)))

export function sweep(file, src = fs.readFileSync(file, 'utf8')) {
  const lines = src.split('\n'); const fails = []; const warns = new Map()
  lines.forEach((line, i) => {
    for (const e of reg.entries) {
      for (const h of e.hard) {
        for (const m of line.matchAll(new RegExp(h.re, 'gim'))) {
          if (h.unlessMatch && new RegExp(h.unlessMatch, 'i').test(m[0])) continue
          if (h.unlessLineMatches && new RegExp(h.unlessLineMatches, 'i').test(line)) continue
          if (/maintain|gepflegt|maintenu|mantenid|メンテ|维护|维护|유지보수/i.test(h.re) && NEG.test(m[0])) continue
          if (allowed(file, e.id, line)) continue
          fails.push({ id: e.id, loc: localeOf(lines, i), line: i + 1, why: h.why, text: line.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).trim() })
        }
      }
      if (e.bare && !allowed(file, e.id, line) && !new RegExp(e.bareSkipLineMatches || '$^').test(line)) {
        const n = [...line.matchAll(new RegExp(e.bare, 'g'))].length
        if (n && !line.includes(e.newName) && !FORMERLY.test(line)) {
          const k = `${e.id}|${localeOf(lines, i)}`; const w = warns.get(k) || { id: e.id, loc: localeOf(lines, i), lines: [] }; w.lines.push(i + 1); warns.set(k, w)
        }
      }
    }
  })
  return { fails, warns: [...warns.values()] }
}

const STATUS = /\b([A-Z][\w.]*(?: [A-Z][\w.]*)?)\b[^.;,/\n]{0,40}?\b(is now|was renamed|has been renamed|renamed to|became|is discontinued|was discontinued|discontinued|new (?:account )?sign-?ups? (?:are )?closed|is joining|joined|shut(?:s)? down|sunset|no longer (?:available|maintained|offered)|ended on)\b/g
export function detect(file, ref) {
  let diff = ''
  try { diff = execFileSync('git', ['diff', '-U0', ref, '--', file], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }) } catch { return [] }
  const known = new Set(reg.entries.flatMap((e) => [e.oldName, e.newName].map((x) => x.toLowerCase())))
  const skipWords = new Set(['January','February','March','April','May','June','July','August','September','October','November','December','Its','Both','The', 'This', 'Choose', 'Status', 'Update', 'It', 'Both', 'We', 'PromptQuorum', 'Free', 'Now'])
  const out = new Map()
  for (const l of diff.split('\n').filter((x) => x.startsWith('+') && !x.startsWith('+++'))) {
    for (const m of l.matchAll(STATUS)) {
      const name = m[1].split(' ').filter((w) => !skipWords.has(w)).join(' ')
      if (!name || known.has(name.toLowerCase()) || [...known].some((k) => name.toLowerCase().includes(k))) continue
      out.set(name, m[0].slice(0, 120))
    }
  }
  return [...out].map(([name, ctx]) => ({ name, ctx }))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const ch = args.find((a) => a.startsWith('--changed')); const ref = ch?.split('=')[1] ?? 'origin/main'
  const det = args.find((a) => a.startsWith('--detect')); const dref = det?.split('=')[1] ?? ref
  let files = args.filter((a) => !a.startsWith('--'))
  if (ch) {
    const names = execFileSync('git', ['diff', '--name-only', ref, '--', 'src/lib'], { cwd: ROOT, encoding: 'utf8' }).split('\n')
    files = names.filter((f) => /^src\/lib\/[^/]+\/articles\/[^/]+\.ts$/.test(f) && fs.existsSync(path.join(ROOT, f)))
  }
  if (!files.length) { console.log('status-sweep: no article files to check'); process.exit(0) }
  let bad = 0
  for (const f of files) {
    const abs = path.isAbsolute(f) ? f : path.join(ROOT, f)
    const { fails, warns } = sweep(f.replace(ROOT + '/', ''), fs.readFileSync(abs, 'utf8'))
    console.log(`status-sweep ${f}: ${fails.length} fail, ${warns.length} warn group(s)`)
    for (const x of fails) console.log(`  FAIL [${x.id}] ${x.loc}:${x.line} ${x.why}\n       …${x.text}…`)
    for (const w of warns) console.log(`  warn [${w.id}] ${w.loc}: bare old name on ${w.lines.length} line(s) without new name or "formerly": ${w.lines.slice(0, 6).join(', ')}`)
    bad += fails.length
    if (det) for (const d of detect(f, dref)) {
      console.log(`  DETECT status sentence for "${d.name}" has no registry entry: "${d.ctx}" -> add one to scripts/status-sweep-registry.json`)
      if (args.includes('--strict-detect')) bad++
    }
  }
  if (bad) { console.error(`status-sweep: ${bad} open item(s). Fix every locale (title, table, matrix, FAQ, steps, captions) or add a reasoned "allow" entry.`); process.exit(1) }
  console.log('status-sweep: ok')
}
