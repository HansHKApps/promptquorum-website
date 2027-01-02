import { Pool } from 'pg'
import { SCHEMA_SQL } from './schema'

let pool: Pool | null = null
let ready: Promise<unknown> | null = null

export const dbUrl = (): string | undefined => process.env.APP_FEEDBACK_DATABASE_URL || process.env.DATABASE_URL // DATABASE_URL: Vercel Neon integration

/** The pool, with the tables created or brought up to date once per server instance. */
export async function feedbackDb(): Promise<Pool> {
  const url = dbUrl()
  if (!url) throw new Error('APP_FEEDBACK_DATABASE_URL is not set')
  pool ??= new Pool({ connectionString: url, max: 3 })
  ready ??= pool.query(SCHEMA_SQL).catch((err) => { ready = null; throw err })
  await ready
  return pool
}
