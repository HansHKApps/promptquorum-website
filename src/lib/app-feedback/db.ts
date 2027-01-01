import { Pool } from 'pg'

let pool: Pool | null = null

export function feedbackDb(): Pool {
  const url = process.env.APP_FEEDBACK_DATABASE_URL || process.env.DATABASE_URL // DATABASE_URL is what the Vercel Neon integration adds
  if (!url) throw new Error('APP_FEEDBACK_DATABASE_URL is not set')
  pool ??= new Pool({ connectionString: url, max: 3 })
  return pool
}
