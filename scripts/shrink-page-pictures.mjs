#!/usr/bin/env node
// Refresh runs only (repo CLAUDE.md "Pictures on refresh"): re-encodes the heavy title pictures of the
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
let count = 0, before = 0, after = 0
for (const name of fs.readdirSync('public/images')) {
  if (!wanted.test(name)) continue
  const file = `public/images/${name}`
  const input = fs.readFileSync(file)
  if (input.length <= 100 * 1024) continue // already small; re-running never re-encodes twice
  const output = await sharp(input).webp({ quality: 80, effort: 5 }).toBuffer()
  if (output.length > input.length * 0.7) continue
  fs.writeFileSync(file, output)
  count++; before += input.length; after += output.length
}
const kb = (n) => Math.round(n / 1024)
console.log(`shrunk ${count} pictures: ${kb(before)} KB -> ${kb(after)} KB`)
