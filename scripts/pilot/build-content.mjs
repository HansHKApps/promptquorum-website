// Merges the translated parts (<input>/out/<lang>/<slug>/part0.json = meta, part1.. = sections) into
// src/lib/pilot/content/<lang>/<slug>.json. Usage: node scripts/pilot/build-content.mjs <input-dir>
import fs from 'node:fs'
import path from 'node:path'

const input = process.argv[2]
const out = path.join(process.cwd(), 'src/lib/pilot/content')
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
let n = 0
for (const lang of fs.readdirSync(path.join(input, 'out'))) {
  for (const slug of fs.readdirSync(path.join(input, 'out', lang))) {
    const dir = path.join(input, 'out', lang, slug)
    if (!fs.statSync(dir).isDirectory()) continue
    const parts = fs.readdirSync(dir).filter((f) => /^part\d+\.json$/.test(f)).sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4)))
    const expected = fs.readdirSync(path.join(input, 'src', slug)).length
    if (parts.length !== expected) { console.log(`INCOMPLETE ${lang}/${slug}: ${parts.length}/${expected} parts`); continue }
    const doc = { meta: read(path.join(dir, parts[0])), sections: parts.slice(1).flatMap((p) => read(path.join(dir, p))) }
    fs.mkdirSync(path.join(out, lang), { recursive: true })
    fs.writeFileSync(path.join(out, lang, `${slug}.json`), JSON.stringify(doc) + '\n')
    n++
  }
}
fs.mkdirSync(path.join(out, 'data'), { recursive: true })
for (const f of fs.readdirSync(path.join(input, 'data'))) fs.copyFileSync(path.join(input, 'data', f), path.join(out, 'data', f))
console.log(`${n} documents written`)
