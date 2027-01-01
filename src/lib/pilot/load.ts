import fs from 'node:fs'
import path from 'node:path'
import type { PilotLang } from './config'

// Content files are written by scripts/pilot/build-content.mjs. Server-only: read at build time, never bundled.
export interface PilotSection {
  key: string
  id?: string
  isTldr?: boolean
  title?: string
  content?: string | string[]
  items?: string[]
  numberedItems?: Array<string | { title: string; whyItMatters?: string }>
  itemHeadings?: boolean
  callouts?: Array<{ type: string; text: string }>
  snippetBlocks?: Array<{ type: string; text: string }>
  faqs?: Array<{ q: string; a: string }>
  note?: string
  subsections?: Array<{ title?: string; content?: string | string[]; list?: string[]; items?: string[]; columns?: string[]; rows?: string[][] }>
  links?: Array<{ url: string; title: string; description?: string }>
  codeBlock?: string
  codeLanguage?: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  promptExamples?: Array<{ label: string; text: string }>
  affiliateLinks?: Array<{ url: string; label?: string; productName: string; productCategory: string }>
  rankedItems?: Array<{ rank?: number; name?: string; title?: string; tagline?: string; verdict?: string; content?: string; pros?: string[]; cons?: string[]; affiliateLinks?: PilotSection['affiliateLinks'] }>
  columns?: string[]
  rows?: string[][]
}

export interface PilotDoc {
  meta: {
    title: string
    seoTitle?: string
    metaDescription: string
    intro?: string
    leadAnswerBlock?: string
    affiliateDisclosure?: boolean
    heroImage?: string
    publishDate: string
    dateModified: string
    quickAnswerTop?: { question?: string; answer?: string; bullets?: string[] }
    quickAnswer?: { title?: string; intro?: string; bullets?: string[]; footer?: string }
    staleBanner?: { label: string; body: string }
    tableWords?: Array<{ en: string; text: string }>
  }
  sections: PilotSection[]
}

export interface PilotTables {
  section: string
  tables: Array<{ label: string; columns: string[]; rows: string[][] }>
}

const DIR = path.join(process.cwd(), 'src/lib/pilot/content')
const read = <T>(file: string): T => JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8')) as T

export const loadPilotDoc = (lang: PilotLang, enPath: string): PilotDoc => read<PilotDoc>(`${lang}/${enPath.split('/')[2]}.json`)

export function loadPilotTables(enPath: string): PilotTables | null {
  const file = `data/${enPath.split('/')[2]}.json`
  return fs.existsSync(path.join(DIR, file)) ? read<PilotTables>(file) : null
}
