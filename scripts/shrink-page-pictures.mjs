#!/usr/bin/env node
// Page updates only (repo CLAUDE.md "Pictures"): re-encodes the heavy title pictures of the
// NAMED pages at WebP quality 80, same file name and pixel size.
//   node scripts/shrink-page-pictures.mjs <slug> [<slug> ...]
// There is deliberately no "all pages" mode.
import fs from 'node:fs'
import sharp from 'sharp'

const slugs = process.argv.slice(2)
if (slugs.length === 0 || slugs.some((s) => !/^[a-z0-9-]+$/.test(s))) {
  console.error('usage: node scripts/shrink-page-pictures.mjs <slug> [<slug> ...]')
  process.exit(1)
}
const wanted = new RegExp(`^(${slugs.join('|')})(-overview)?-hero-(en|de|fr|ja|zh|es|pt|ar|ko)\\.webp$`)
// Also every hero the page's article file points to (file names can differ from the slug).
const referenced = new Set()
for (const cluster of fs.readdirSync('src/lib', { withFileTypes: true })) {
  for (const slug of slugs) {
    const article = `src/lib/${cluster.name}/articles/${slug}.ts`
    if (!cluster.isDirectory() || !fs.existsSync(article)) continue
    for (const m of fs.readFileSync(article, 'utf8').matchAll(/\/images\/([A-Za-z0-9._-]*hero[A-Za-z0-9._-]*\.webp)/g)) referenced.add(m[1])
  }
}
let count = 0, before = 0, after = 0
for (const name of fs.readdirSync('public/images')) {
  if (!wanted.test(name) && !referenced.has(name)) continue
  const file = `public/images/${name}`
  const input = fs.readFileSync(file)
  if (input.length <= 60 * 1024) continue // already small; re-running never re-encodes twice
  const output = await sharp(input).webp({ quality: 80, effort: 5 }).toBuffer()
  if (output.length > input.length * 0.9) continue
  fs.writeFileSync(file, output)
  count++; before += input.length; after += output.length
}
const kb = (n) => Math.round(n / 1024)
console.log(`shrunk ${count} pictures: ${kb(before)} KB -> ${kb(after)} KB`)
