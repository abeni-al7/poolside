// Records the demo video from a running site:
//   node scripts/record-demo.mjs [url] [out-dir]
// Writes a .webm; docs/media holds the mp4 and gif made from it with ffmpeg.

import { chromium } from 'playwright'

const url = (process.argv[2] ?? 'https://poolside-pg.vercel.app/').replace(/\/$/, '')
const out = process.argv[3] ?? 'demo-out'
const pause = (ms) => new Promise((r) => setTimeout(r, ms))
const scrollTo = (page, selector, offset = 24) =>
  page.evaluate(
    ([s, o]) => {
      const el = document.querySelector(s)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - o, behavior: 'smooth' })
    },
    [selector, offset],
  )

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: out, size: { width: 1440, height: 900 } } })
const page = await context.newPage()
await page.goto(url + '/?e=shop')
await page.evaluate(() => document.fonts.ready)
await page.locator('.verdict').waitFor()
await pause(3400)

// The house in each situation: a normal day, the autoscale maximum, a deploy at that maximum.
await scrollTo(page, '#house')
await pause(1400)
await page.getByRole('radio', { name: /Running now/ }).click()
await pause(2800)
await page.getByRole('radio', { name: /At autoscale maximum/ }).click()
await pause(2800)
await page.getByRole('radio', { name: /Deploying at maximum/ }).click()
await pause(3000)

// The findings and the services table.
await scrollTo(page, '#findings')
await pause(3600)
await scrollTo(page, '#services')
await pause(3200)

// The same shop behind PgBouncer.
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
await pause(800)
await page.getByRole('button', { name: 'Examples' }).click()
await pause(1200)
await page.getByRole('button', { name: /behind PgBouncer/ }).click()
await page.locator('.verdict').waitFor()
await pause(2600)
await scrollTo(page, '#house')
await pause(3600)

await context.close()
await browser.close()
console.log(`video written to ${out}`)
