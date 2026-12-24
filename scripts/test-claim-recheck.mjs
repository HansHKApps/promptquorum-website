// Tests for scripts/claim-recheck.mjs (PAGE_UPDATER.md Step 0.6).
import assert from 'node:assert/strict'
import { extractClaims, isUpdate, parseClaimFile, problemsFor, template } from './claim-recheck.mjs'

const article = (claim, date = '2026-12-26') => `export const article = {
  en: {
    dateModified: '${date}',
    // not a company comment
    title: 'Example App Review',
    intro: '${claim} It has a calm look.',
    nugget: { angle: 'x', fact: 'It is free and costs 0.', sourceUrl: 'https://example.org', readDate: '2026-12-26' },
    rows: [{ 'Model family': 'Danube 3' }],
    faqs: [{ q: 'Is it free?', a: 'Choose it if you like calm apps and not loud ones.' }],
  },
  de: { intro: 'Keine finanzierte Firma, nur 3 Personen.' },
}`
const BAD = 'It is built by one person, not a funded company.'
const src = article(BAD)
const file = 'src/lib/power-local-llm/articles/example-review.ts'

const claims = extractClaims(src)
assert.ok(claims.includes(BAD), 'an old publisher claim is listed')
assert.ok(claims.includes('Danube 3'), 'short table cells with a version are listed')
assert.ok(!claims.some((c) => /Keine|comment|costs 0|free\?/.test(c)), 'other locales, comments, nugget and questions are not')

const problems = (claimText, s = src, extra = {}) => problemsFor({ src: s, claimText, slug: 'example-review', ...extra })
assert.match(problems('')[0], /no claim-check file/)

const empty = template(file, src)
assert.ok(problems(empty).some((p) => /not checked/.test(p)), 'an unfilled list fails')

const fill = (text) => text
  .replace('Checked:', 'Checked: 2026-12-26')
  .replace('Publisher: ', 'Publisher: Example UG | https://example.org/imprint')
  .replace(/\|  \|  \|$/gm, '| https://example.org/source | confirmed |')
const done = fill(empty)
assert.deepEqual(problems(done), [])
assert.equal(parseClaimFile(done).rows.length, claims.length)

assert.ok(problems(done, article(BAD, '2026-12-30')).some((p) => /check them again/.test(p)), 'a newer date needs a new check')
assert.ok(problems(done, article('It now supports 9 languages.')).some((p) => /not checked/.test(p)), 'new text needs a row')
assert.ok(problems(done.replace(/^Publisher:.*$/m, 'Publisher: ')).some((p) => /Publisher/.test(p)))
assert.ok(problems(done.replaceAll('https://example.org/source', 'https://www.promptquorum.com/x')).some((p) => /source URL/.test(p)), 'our own page is not a source')
assert.ok(problems(done.replace(/(not a funded company\. \| )[^|]*\| confirmed/, '$1- | opinion')).some((p) => /cannot be passed as opinion/.test(p)))
assert.ok(problems(done.replace(/(not a funded company\. \| [^|]*\| )confirmed/, '$1removed')).some((p) => /still on the page/.test(p)))
assert.ok(problems('Checked: 2026-12-26\nMode: number-only', src, { numberOnlyOk: false }).some((p) => /words changed/.test(p)))
assert.deepEqual(problems('Checked: 2026-12-26\nMode: number-only'), [])
assert.match(template(file, src, done), /not a funded company\. \| https:\/\/example\.org\/source \| confirmed/, 're-running init keeps filled rows')
assert.match(template(file, src, done), /^Checked:$/m, 'but the date has to be set again')

const published = (d) => article(BAD).replace("title:", `publishDate: '${d}',\n    title:`)
assert.equal(isUpdate(published('2026-12-26')), false, 'a new article is not an update')
assert.equal(isUpdate(published('2026-09-05')), true, 'the same article updated later is')

console.log('claim re-check tests passed')
