import fs from 'node:fs'
import path from 'node:path'
import type { SearchEntry } from '@/components/search/search-utils'

// Reads the per-locale entries written in prebuild by scripts/generate-askhans-corpus.mjs
// (from buildAllSearchEntries). Importing the builder here pulled every article barrel into
// the function and pushed it over Vercel's 250 MB limit.
export function readSearchEntries(lang: string): SearchEntry[] {
  const file = path.join(process.cwd(), 'generated-corpus', `search-${lang}.json`)
  return JSON.parse(fs.readFileSync(file, 'utf8')) as SearchEntry[]
}
