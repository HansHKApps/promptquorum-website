#!/usr/bin/env node
// Arabic-only hero for /power-local-llm/gpu-server-hosting-cudo-cherry-database-mart (2026-12-23).
// The shared generator (gen-gpu-cloud-hub-heroes.mjs) renders the AR title with a colon and a
// conjunction attached to a Latin name, which comes out garbled; this one uses a dash and commas.
// Usage: HERO_BASE=http://localhost:3927 node scripts/gen-gpu-server-hosting-heroes.mjs
import fs from 'node:fs'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3927'
const OUT = process.env.HERO_OUT || 'public/images'
const slug = 'gpu-server-hosting-cudo-cherry-database-mart'
const body = {
  lang: 'ar',
  title: 'استضافة خوادم GPU المخصصة',
  highlights: ['CUDO Compute', 'Cherry Servers', 'Database Mart'],
}
const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
if (!res.ok) throw new Error(`HTTP ${res.status}`)
const buf = Buffer.from(await res.arrayBuffer())
const out = `${OUT}/${slug}-overview-hero-ar.webp`
await sharp(buf).webp({ lossless: true, effort: 6 }).toFile(out)
console.log(`${out} (${fs.statSync(out).size} bytes)`)
