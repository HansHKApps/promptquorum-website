import { z } from 'zod'
import { fieldsFor, type SetKey } from './forms'

export const TEXT_MIN = 40
export const TEXT_MAX = 2000
/** Anything faster than this after opening the form is a script. */
export const MIN_FILL_MS = 4000

export const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ko', 'ar'] as const

export const submitSchema = z.object({
  app: z.string().regex(/^[a-z0-9-]{1,80}$/),
  kind: z.enum(['feedback', 'maker_message']),
  lang: z.enum(LOCALES),
  text: z.string().trim().min(TEXT_MIN).max(TEXT_MAX),
  works: z.enum(['yes', 'problems', 'no']).optional(),
  name: z.string().trim().max(40).optional(),
  claimsMaker: z.boolean().default(false),
  accepted: z.literal(true),
  answers: z.record(z.string(), z.string()).default({}),
  elapsedMs: z.number().int().nonnegative(),
  /** honeypot: hidden in the form, people leave it empty */
  website: z.string().max(200).optional(),
  makerCode: z.string().max(40).optional(),
  replyTo: z.uuid().optional(),
}).refine((v) => v.kind !== 'feedback' || v.works !== undefined || !!v.makerCode, { path: ['works'], message: 'required' })

export type Submission = z.infer<typeof submitSchema>

/** Keep only fields and values that belong to this app's question set; everything else is dropped. */
export function cleanAnswers(set: SetKey, answers: Record<string, string>): Record<string, string> {
  const fields = fieldsFor(set)
  return Object.fromEntries(Object.entries(answers).filter(([k, v]) => Object.hasOwn(fields, k) && fields[k].includes(v)))
}

const LINK = /(https?:\/\/|www\.|\b[\p{L}\p{N}-]+\.(com|net|org|io|ai|app|dev|co|de|fr|ru|cn|xyz|info)\b)/iu
export const hasLink = (text: string): boolean => LINK.test(text)

/** The same words for the same app count as a duplicate, whatever the spacing, case or punctuation. */
export const dupKey = (app: string, text: string): string => `${app}|${text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')}`
