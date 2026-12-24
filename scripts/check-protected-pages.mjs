#!/usr/bin/env node
/**
 * Refuses changes to protected pages (docs/tests/protected-pages.json) until their end date:
 * title, description and content alike, since any edit to the article file counts.
 * Runs in `npm run check:page-updater` and blocks `scripts/session.sh finish`.
 *
 * A required correction of a wrong fact is allowed: add { "date", "note" } to that entry's
 * "corrections" in the same branch, and report it.
 *
 * Usage: node scripts/check-protected-pages.mjs [--base=origin/main] [--root=<repo>]
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { PROTECTED_FILE, findArticleFile, isActive, loadProtected, parseProtected } from './article-differentiation.mjs'

const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3)
const root = path.resolve(arg('root') ?? '.')
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
const tryGit = (...a) => { try { return git(...a) } catch { return null } }

const ref = arg('base') ?? 'origin/main'
const base = tryGit('merge-base', ref, 'HEAD')
const current = loadProtected(root)
if (!base) {
  if (!current.some((e) => isActive(e))) process.exit(0)
  console.error(`PROTECTED pages check: cannot find base "${ref}", so changes cannot be verified.`)
  process.exit(1)
}

// Union with the base list: a branch cannot drop a protection and edit the page in one go.
const before = parseProtected(tryGit('show', `${base}:${PROTECTED_FILE}`))
const entries = new Map()
for (const e of [...before, ...current]) if (isActive(e)) entries.set(e.path, e)

const problems = []
for (const [page, entry] of entries) {
  const file = findArticleFile(page, root)
    ?? findArticleFileInBase(page)
  if (!file) { problems.push(`${page}: no article file found, so it cannot be protected (fix the path)`); continue }
  const changed = !fs.existsSync(path.join(root, file)) || tryGit('diff', '--quiet', base, '--', file) === null
  if (!changed) continue
  const corrections = (list) => list.find((e) => e.path === page)?.corrections ?? []
  const added = corrections(current).filter((c) => !corrections(before).some((b) => b.date === c.date && b.note === c.note))
  if (added.some((c) => c.date && c.note)) {
    console.log(`protected page corrected: ${page} (${added.map((c) => `${c.date}: ${c.note}`).join('; ')}) — report this`)
  } else {
    problems.push(`${page} is protected until ${entry.until} (${entry.reason}) but ${file} changed`)
  }
}

/** A deleted page no longer resolves in the working tree. */
function findArticleFileInBase(page) {
  const [, cluster, slug] = page.split('/')
  const file = `src/lib/${cluster}/articles/${slug}.ts`
  return tryGit('cat-file', '-e', `${base}:${file}`) === null ? null : file
}

if (problems.length) {
  console.error(problems.map((p) => 'PROTECTED ' + p).join('\n'))
  console.error(`Revert the change. For a wrong fact only: record it under "corrections" in ${PROTECTED_FILE}.`)
  process.exit(1)
}
console.log(`protected pages check: ${entries.size} active, no unrecorded change`)
