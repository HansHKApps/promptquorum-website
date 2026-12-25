#!/usr/bin/env node
/**
 * Fails when any content source links to a competitor-directory domain.
 * Owner rule (2026-12-24): no links to other app directories (they compete with our own
 * directory). A plain-text mention of the name is allowed; a URL or a markdown link is not.
 * Add a domain to BLOCKED to ban it. Scans src/ (all locales, articles, app tiles, data, generated).
 * Usage: node scripts/validate-no-competitor-directory-links.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const BLOCKED = ['localhosted.com']
const EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.mdx', '.html', '.txt'])
const esc = (d) => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// URL form (http/https/protocol-relative) or a markdown link target that starts with the bare domain.
const re = new RegExp(`(?:https?:)?//(?:[a-z0-9-]+\\.)*(?:${BLOCKED.map(esc).join('|')})(?![a-z0-9-])|\\]\\(\\s*(?:${BLOCKED.map(esc).join('|')})`, 'i')

const hits = []
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== '.next') walk(p); continue }
    if (!EXT.has(path.extname(e.name))) continue
    const lines = fs.readFileSync(p, 'utf8').split('\n')
    lines.forEach((l, i) => { if (re.test(l)) hits.push(`${path.relative(ROOT, p)}:${i + 1}: ${l.trim().slice(0, 140)}`) })
  }
}
walk(path.join(ROOT, 'src'))
if (hits.length) {
  console.error(`Competitor-directory links found (${hits.length}). Remove the link; a plain-text name is fine:`)
  console.error(hits.join('\n'))
  process.exit(1)
}
console.log(`No links to competitor-directory domains (${BLOCKED.join(', ')}).`)
