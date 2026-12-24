#!/usr/bin/env node
/** Tests for the Step 0.3 / 0.4 checks: a nugget, none-found, a missing field, a protected page. */
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scripts = path.dirname(fileURLToPath(import.meta.url))
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pq-diff-'))
const write = (file, text) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
  fs.writeFileSync(path.join(root, file), text)
}
const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: root, stdio: 'ignore' })
const run = (script, ...a) => {
  const r = spawnSync('node', [path.join(scripts, script), ...a], { cwd: root, encoding: 'utf8' })
  return { code: r.status, out: r.stdout + r.stderr }
}

const article = (fields) => `export const article = {
  en: {
    designSkin: 'hub',
    title: 'Demo',
    publishDate: '2027-01-10', // first publication: the Step 0.6 gate has its own test
    dateModified: '2027-01-10',
${fields}
  },
}
`.replace("designSkin: 'hub',\n", "designSkin: 'hub',\n".repeat(9))

const NUGGET = `    originalSource: 'https://example.com/demo',
    nugget: {
      angle: 'No Windows installer',
      fact: 'The release page ships macOS builds only {checked}.',
      sourceUrl: 'https://example.com/demo/releases',
      readDate: '2027-01-10',
    },`
const NONE_FOUND = `    originalSource: 'https://example.com/demo',\n    nugget: 'none-found',`
const FILE = 'src/lib/power-local-llm/articles/demo-review.ts'
const complete = () => run('check-page-updater-complete.mjs', '--all', '--root', root)
const coverage = (title) => {
  write('page.html', `<title>${title}</title><main><h1>Demo review</h1><p>Demo review.</p></main>`)
  return run('query-coverage.mjs', '--html=page.html', `--article=${FILE}`, '--locale=en', '--queries', 'demo review', '--strict')
}

try {
  // nugget: complete; grade A alone is not enough for coverage
  write(FILE, article(NUGGET))
  assert.equal(complete().code, 0, complete().out)
  let r = coverage('Demo Review')
  assert.match(r.out, /\| A \| demo review/)
  assert.match(r.out, /differentiation missing: title does not carry/)
  assert.equal(r.code, 1)
  r = coverage('Demo Review: No Windows Installer')
  assert.doesNotMatch(r.out, /differentiation missing/)
  assert.equal(r.code, 0, r.out)

  // none-found: complete; reported, but not a gap
  write(FILE, article(NONE_FOUND))
  assert.equal(complete().code, 0, complete().out)
  r = coverage('Demo Review')
  assert.match(r.out, /differentiation missing: none found/)
  assert.equal(r.code, 0, r.out)

  // no original: nugget not required
  write(FILE, article("    originalSource: 'none',"))
  assert.equal(complete().code, 0, complete().out)

  // missing fields
  for (const [fields, message] of [
    ['', /no originalSource/],
    ["    originalSource: 'https://example.com/demo',", /no nugget/],
    [NUGGET.replace(/\n      readDate: .*\n/, '\n'), /nugget\.readDate missing/],
    [NUGGET.replace(/\n      sourceUrl: .*\n/, '\n'), /nugget\.sourceUrl missing/],
  ]) {
    write(FILE, article(fields))
    r = complete()
    assert.equal(r.code, 1, r.out)
    assert.match(r.out, message)
  }
  // ...also in a cluster without the hub skin, but not before the start date
  write(FILE, article(NONE_FOUND))
  write('src/lib/smart-home/articles/hub.ts', "export const article = { en: {\n  dateModified: '2027-01-10',\n} }\n")
  assert.match(complete().out, /smart-home\/hub\.ts.*no originalSource/)
  write('src/lib/smart-home/articles/hub.ts', "export const article = { en: {\n  dateModified: '2026-12-01',\n} }\n")
  assert.equal(complete().code, 0, complete().out)

  // protected page, including a slug that differs from its file name
  write('src/lib/power-local-llm/slugs.ts', "export const S = {\n  'demo': 'demo-review',\n}\n")
  write('docs/tests/protected-pages.json', JSON.stringify({ pages: [{ path: '/power-local-llm/demo', until: '2999-01-01', reason: 'control page' }] }))
  git('init', '-q')
  git('add', '-A')
  git('commit', '-qm', 'base')
  const guard = () => run('check-protected-pages.mjs', '--base=HEAD', `--root=${root}`)
  assert.equal(guard().code, 0, guard().out)
  write(FILE, article(NUGGET))
  r = guard()
  assert.equal(r.code, 1, r.out)
  assert.match(r.out, /PROTECTED \/power-local-llm\/demo/)
  // removing the protection in the same branch does not help
  write('docs/tests/protected-pages.json', JSON.stringify({ pages: [] }))
  assert.equal(guard().code, 1)
  // a recorded fact correction is allowed
  write('docs/tests/protected-pages.json', JSON.stringify({ pages: [{ path: '/power-local-llm/demo', until: '2999-01-01', reason: 'control page', corrections: [{ date: '2027-01-10', note: 'wrong licence' }] }] }))
  assert.equal(guard().code, 0, guard().out)

  console.log('test-refresh-differentiation: all assertions passed')
} finally {
  fs.rmSync(root, { recursive: true, force: true })
}
