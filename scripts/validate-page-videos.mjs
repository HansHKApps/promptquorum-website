// Fails the build if any page-video entry is incomplete or malformed.
// Data: src/data/page-videos.json. Thumbnails are self-hosted: public/video-thumbs/<id>.jpg must exist.
import fs from 'node:fs'
import path from 'node:path'
const data = JSON.parse(fs.readFileSync('src/data/page-videos.json', 'utf8'))
const CLUSTERS = ['local-llms', 'power-local-llm', 'smart-home', 'prompt-bites']
// Article files keep their old year name after a URL rename; entries here are keyed by URL slug.
const articleFile = (slug) =>
  CLUSTERS.flatMap((c) => [slug, `${slug}-2026`, `${slug}-2027`].map((n) => `src/lib/${c}/articles/${n}.ts`)).find((f) => fs.existsSync(f))
const errors = []
const seen = new Map()
for (const [slug, v] of Object.entries(data)) {
  if (slug.startsWith('_')) continue
  const file = articleFile(slug)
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
    // placement may list alternates ("a|b") for locale forks with a different section layout; every one of the
    // 9 locale blocks must contain one of them, otherwise the full video silently disappears in that locale.
    const alts = String(v.full.placement || '').split('|').filter(Boolean)
    const text = fs.readFileSync(file, 'utf8')
    const hits = alts.reduce((n, key) => n + (text.match(new RegExp(`^\\s*['"]?${key}['"]?\\s*:\\s*\\{`, 'gm')) || []).length, 0)
    if (!alts.length || hits < 9) errors.push(`${slug}.full: placement "${v.full.placement}" found in ${hits}/9 locale blocks of ${file}`)
  }
  if (v.embedShort) {
    const sh = v.embedShort
    if (!/^[A-Za-z0-9_-]{11}$/.test(sh.id || '')) errors.push(`${slug}.embedShort: malformed id ${JSON.stringify(sh.id)}`)
    else {
      if (seen.has(sh.id)) errors.push(`${slug}.embedShort: duplicate id ${sh.id} (also ${seen.get(sh.id)})`)
      seen.set(sh.id, `${slug}.embedShort`)
      if (!fs.existsSync(path.join('public/video-thumbs', `${sh.id}.jpg`))) errors.push(`${slug}.embedShort: public/video-thumbs/${sh.id}.jpg missing`)
    }
    if (!sh.title) errors.push(`${slug}.embedShort: title missing`)
    if (!Number.isInteger(sh.durationSeconds) || sh.durationSeconds <= 0) errors.push(`${slug}.embedShort: durationSeconds must be a positive integer`)
  }
  if (Array.isArray(v.shorts)) for (const sh of v.shorts) if (!/^[A-Za-z0-9_-]{11}$/.test(sh.id || '')) errors.push(`${slug}.shorts: malformed id ${JSON.stringify(sh.id)}`)
}
// Page-language videos (src/data/locale-videos.json)
const localeData = JSON.parse(fs.readFileSync('src/data/locale-videos.json', 'utf8'))
for (const [key, langs] of Object.entries(localeData)) {
  if (key.startsWith('_')) continue
  if (!['academy', 'directory'].includes(key) && !articleFile(key)) errors.push(`locale-videos ${key}: no article file`)
  for (const [lang, list] of Object.entries(langs)) for (const e of list) {
    const tag = `locale-videos ${key}.${lang}.${e.id}`
    if (!/^[A-Za-z0-9_-]{11}$/.test(e.id || '')) errors.push(`${tag}: malformed id`)
    else if (seen.has(e.id)) errors.push(`${tag}: duplicate id (also ${seen.get(e.id)})`)
    else if (!fs.existsSync(path.join('public/video-thumbs', `${e.id}.jpg`))) errors.push(`${tag}: thumbnail missing`)
    seen.set(e.id, tag)
    if (!e.title || !e.description) errors.push(`${tag}: title/description missing`)
    if (Number.isNaN(Date.parse(e.uploadDate))) errors.push(`${tag}: uploadDate not ISO 8601`)
    if (!Number.isInteger(e.seconds) || e.seconds <= 0) errors.push(`${tag}: seconds must be a positive integer`)
  }
}
if (errors.length) { console.error(`validate-page-videos: ${errors.length} problem(s)\n - ` + errors.join('\n - ')); process.exit(1) }
console.log(`validate-page-videos: OK (${seen.size} videos)`)
