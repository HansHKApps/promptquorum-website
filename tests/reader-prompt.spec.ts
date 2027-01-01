// Reader prompt on review pages, on Playwright's fake clock. Run like directory-popup.spec.ts.
import { expect, test, type Page } from './fixtures'

const REVIEW = '/power-local-llm/omlx-review'
const PROMPT = '[data-reader-prompt]'

async function open(page: Page, url = REVIEW, human = true) {
  await page.addInitScript((h) => {
    if (h) Object.defineProperty(navigator, 'webdriver', { get: () => false })
    // a recorded cookie choice, so the cookie dialog is not in the way
    window.localStorage.setItem('analytics_consent', JSON.stringify({ state: 'denied', analytics: false, recordings: false, marketing: false, ts: Date.now(), version: 2 }))
    const w = window as unknown as { __events: unknown[]; umami: unknown }
    w.__events = []
    w.umami = { track: (name: string, data: unknown) => w.__events.push([name, data]) }
  }, human)
  await page.clock.install()
  await page.goto(url)
  await page.clock.runFor(5000)
  await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {})
  await page.waitForTimeout(500)
  await page.evaluate(() => {
    const article = document.querySelector('article')!
    window.scrollTo({ top: article.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
  })
  await page.clock.runFor(3000) // the jump to the article is not reading
}

/** `seconds` of reading: a small mouse movement every 10 s. */
async function read(page: Page, seconds: number) {
  for (let s = 0; s < seconds; s += 10) {
    await page.mouse.move(200 + (s % 40), 300)
    await page.clock.runFor(Math.min(10, seconds - s) * 1000)
  }
}

const events = (page: Page) => page.evaluate(() => (window as unknown as { __events: [string, Record<string, string>][] }).__events.filter((e) => e[0].startsWith('feedback_')))

test.describe('reader prompt', () => {
  test('appears after 60 s of reading, stores nothing until a click', async ({ page }) => {
    await open(page)
    await read(page, 50)
    await expect(page.locator(PROMPT)).toHaveCount(0)
    await read(page, 20)
    await expect(page.locator(PROMPT)).toBeVisible()
    expect(await page.evaluate(() => [localStorage.getItem('pq_reader_prompt_used'), sessionStorage.getItem('pq_reader_prompt_done')])).toEqual([null, null])
    const [shown] = await events(page)
    expect(shown[0]).toBe('feedback_prompt_shown')
    expect(shown[1]).toMatchObject({ app: 'omlx', lang: 'en' })
    expect(shown[1].combo).toBe(`omlx|en|${shown[1].device}|live`)
  })

  test('an idle open tab never triggers it', async ({ page }) => {
    await open(page)
    await page.mouse.move(200, 300)
    await page.clock.runFor(300_000)
    await expect(page.locator(PROMPT)).toHaveCount(0)
  })

  test('"I\'m using it" counts once, thanks, and is never asked again', async ({ page }) => {
    const posts: unknown[] = []
    await page.route('**/api/app-use', (route) => {
      posts.push(route.request().postDataJSON())
      return route.fulfill({ json: { ok: true } })
    })
    await open(page)
    await read(page, 70)
    await page.locator(PROMPT).getByRole('button', { name: "I'm using it" }).click()
    await expect(page.locator(PROMPT)).toContainText('Thank you')
    expect(posts).toEqual([{ app: 'omlx', lang: 'en' }])
    await page.reload()
    await page.clock.runFor(5000)
    await read(page, 90)
    await expect(page.locator(PROMPT)).toHaveCount(0)
    expect(await page.evaluate(() => localStorage.getItem('pq_reader_prompt_used'))).toBe('["omlx"]')
  })

  test('"I want to use it" congratulates, no request', async ({ page }) => {
    let posted = false
    await page.route('**/api/app-use', (route) => {
      posted = true
      return route.fulfill({ json: { ok: true } })
    })
    await open(page)
    await read(page, 70)
    await page.locator(PROMPT).getByRole('button', { name: 'I want to use it' }).click()
    await expect(page.locator(PROMPT)).toContainText('Great choice. Enjoy trying it!')
    expect(posted).toBe(false)
    expect((await events(page)).map((e) => e[0])).toEqual(['feedback_prompt_shown', 'feedback_prompt_want'])
  })

  test('close: gone for this visit, and the directory popup stays away', async ({ page }) => {
    await open(page)
    await read(page, 70)
    await page.locator(PROMPT).getByRole('button', { name: 'Close' }).click()
    await expect(page.locator(PROMPT)).toHaveCount(0)
    expect((await events(page)).map((e) => e[0])).toEqual(['feedback_prompt_shown', 'feedback_prompt_closed'])
    await read(page, 150)
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('not for automated browsers', async ({ page }) => {
    await open(page, REVIEW, false)
    await read(page, 90)
    await expect(page.locator(PROMPT)).toHaveCount(0)
  })

  test('arabic: right to left, inside the screen', async ({ page }) => {
    await open(page, `/ar${REVIEW}`)
    await read(page, 70)
    const card = page.locator(PROMPT)
    await expect(card).toHaveAttribute('dir', 'rtl')
    const box = (await card.boundingBox())!
    const { width, height } = page.viewportSize()!
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(width + 1)
    expect(box.height).toBeLessThan(height * 0.35)
  })
})
