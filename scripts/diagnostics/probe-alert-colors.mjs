import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const require = createRequire(
  resolve(process.env.COLOR_PROBE_RUNTIME, 'package.json'),
)
const { chromium } = require('playwright')
const { PNG } = require('pngjs')
const output = 'test-results/color-probe'
await mkdir(output, { recursive: true })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'UTC',
    reducedMotion: 'reduce',
  })
  await page.clock.setFixedTime(new Date('2025-06-16T10:00:00Z'))
  const cases = [
    ['default', 'light'],
    ['default', 'dark'],
    ['as-child', 'light'],
    ['as-child', 'dark'],
    ['statuses', 'light'],
    ['statuses', 'dark'],
    ['statuses-dark', 'dark'],
  ]
  const assets = await readdir('storybook-static/assets')
  const css = []
  for (const name of assets.filter((name) => name.endsWith('.css')).sort()) {
    css.push({
      name,
      sha256: createHash('sha256')
        .update(await readFile(`storybook-static/assets/${name}`))
        .digest('hex'),
    })
  }
  for (const [story, theme] of cases) {
    await page.goto(
      `http://127.0.0.1:6007/iframe.html?id=components-alert--${story}&viewMode=story&globals=theme:${theme};locale:en;dir:ltr`,
    )
    await page.waitForFunction(
      () => window.__STORYBOOK_PREVIEW__?.currentRender?.phase === 'finished',
    )
    await page.waitForLoadState('networkidle')
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.fonts, (font) => font.load()))
      await document.fonts.ready
      await new Promise((done) =>
        requestAnimationFrame(() => requestAnimationFrame(done)),
      )
    })
    const data = await page.evaluate(() => {
      const alert = document.querySelector('[data-status="info"]')
      const icon = alert.querySelector('[data-status-icon]')
      const style = getComputedStyle(alert)
      return {
        theme: document.documentElement.dataset.theme,
        blueToken: style.getPropertyValue('--color-blue').trim(),
        blackToken: style.getPropertyValue('--color-black').trim(),
        background: style.backgroundColor,
        iconColor: getComputedStyle(icon).color,
        rect: alert.getBoundingClientRect().toJSON(),
        font: style.fontFamily,
        dpr: devicePixelRatio,
      }
    })
    assert.equal(data.theme, theme)
    const screenshot = await page.screenshot({
      animations: 'disabled',
      scale: 'css',
    })
    const name = `${story}--${theme}`
    await writeFile(`${output}/${name}.png`, screenshot)
    const png = PNG.sync.read(screenshot)
    const counts = new Map()
    for (let i = 0; i < png.data.length; i += 4) {
      const rgb = Array.from(png.data.subarray(i, i + 4)).join(',')
      counts.set(rgb, (counts.get(rgb) ?? 0) + 1)
    }
    const result = {
      playwright: process.env.COLOR_PROBE_VERSION,
      browser: browser.version(),
      css,
      ...data,
      pixels: Array.from(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12),
    }
    await writeFile(`${output}/${name}.json`, JSON.stringify(result, null, 2))
    console.log(JSON.stringify(result))
  }
} finally {
  await browser.close()
}
