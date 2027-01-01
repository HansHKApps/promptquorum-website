// Browser side of the correction step. Any problem means "no proposal", so sending is never blocked.
export const CORRECT_WAIT_MS = 8000

/** The corrected text when it differs from what was written, otherwise null (identical, error or timeout). */
export async function proposeCorrection(text: string, call: (signal: AbortSignal) => Promise<Response>, waitMs = CORRECT_WAIT_MS): Promise<string | null> {
  const abort = new AbortController()
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<null>((resolve) => { timer = setTimeout(() => { abort.abort(); resolve(null) }, waitMs) })
  const ask = async (): Promise<string | null> => {
    const res = await call(abort.signal)
    if (!res.ok) return null
    const { corrected } = (await res.json()) as { corrected?: unknown }
    return typeof corrected === 'string' && corrected.trim() && corrected.trim() !== text.trim() ? corrected : null
  }
  try {
    return await Promise.race([ask(), timeout])
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
