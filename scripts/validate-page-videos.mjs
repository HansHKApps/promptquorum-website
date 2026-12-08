// Fails the build if any page-video entry is incomplete or malformed.
// Data: src/data/page-videos.json. Thumbnails are self-hosted: public/video-thumbs/<id>.jpg must exist.
import fs from 'node:fs'
import path from 'node:path'
const data = JSON.parse(fs.readFileSync('src/data/page-videos.json', 'utf8'))
const CLUSTERS = ['local-llms', 'power-local-llm', 'smart-home']
const errors = []
const seen = new Map()
for (const [slug, v] of Object.entries(data)) {
  if (slug.startsWith('_')) continue
  const file = CLUSTERS.map((c) => `src/lib/${c}/articles/${slug}.ts`).find((f) => fs.existsSync(f))
  if (!file) { errors.push(`${slug}: no article file in ${CLUSTERS.join('/')}`); continue }
  for (const slot of ['twoMin', 'full']) {
    const e = v[slot]
    const tag = `${slug}.${slot}`
    if (!e) { errors.push(`${tag}: missing`); continue }
    if (!/^[A-Za-z0-9_-]{11}$/.test(e.id || '')) errors.push(`${tag}: id empty or malformed (${JSON.stringify(e.id)})`)
    else {
      if (seen.has(e.id)) errors.push(`${tag}: duplicate id ${e.id} (also ${seen.get(e.id)})`)
      seen.set(e.id, tag)
      if (!fs.existsSync(path.join('public/video-thumbs', `${e.id}.jpg`))) errors.push(`${tag}: public/video-thumbs/${e.id}.jpg missing`)
    }
    if (!e.title || /^TODO/.test(e.title)) errors.push(`${tag}: title missing/TODO`)
    if (!e.description) errors.push(`${tag}: description missing`)
    if (!/^\d{4}-\d{2}-\d{2}/.test(e.uploadDate || '') || Number.isNaN(Date.parse(e.uploadDate))) errors.push(`${tag}: uploadDate not ISO 8601`)
    if (!Number.isInteger(e.durationSeconds) || e.durationSeconds <= 0) errors.push(`${tag}: durationSeconds must be a positive integer`)
  }
  if (v.full && file) {
    const key = v.full.placement
    if (!key || !new RegExp(`['"]?${key}['"]?\\s*:\\s*\\{`).test(fs.readFileSync(file, 'utf8'))) errors.push(`${slug}.full: placement section "${key}" not found in article`)
  }
}
if (errors.length) { console.error(`validate-page-videos: ${errors.length} problem(s)\n - ` + errors.join('\n - ')); process.exit(1) }
console.log(`validate-page-videos: OK (${seen.size} videos)`)
