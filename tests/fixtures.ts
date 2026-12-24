import { test as base } from '@playwright/test'

export * from '@playwright/test'

/**
 * Shared Playwright `test`: keeps test traffic out of Umami.
 * The Umami script and its event beacon are served same-origin under /lib/s/ (see
 * next.config.ts + middleware.ts). The route is registered on the browser context, so it is
 * in place before any page loads and covers every page and popup the test opens.
 * Import `test` and `expect` from here, never straight from '@playwright/test'.
 */
export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route('**/lib/s/**', (route) => route.abort())
    await use(context)
  },
})
