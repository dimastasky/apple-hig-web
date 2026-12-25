#!/usr/bin/env node
// Run from the project that supplies Playwright. No installations or clicks.
import { createRequire } from 'node:module'
import { join } from 'node:path'

const [input, engine = 'chromium'] = process.argv.slice(2)
if (!input || !['chromium', 'webkit', 'firefox'].includes(engine)) {
  console.error('Usage: node measure-ui.mjs <http(s)://page> [chromium|webkit|firefox]')
  process.exit(2)
}

const url = new URL(input)
if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Use an HTTP(S) URL.')
const fromApp = createRequire(join(process.cwd(), 'package.json'))
let playwright
for (const name of ['playwright', '@playwright/test']) {
  try {
    playwright = fromApp(name)
    break
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error
  }
}
if (!playwright) {
  console.error('Playwright is missing from the current project. Check the page manually in a browser.')
  process.exit(2)
}

const scenarios = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024, touch: true },
  { width: 390, height: 844, touch: true },
  { width: 844, height: 390, touch: true },
  { width: 320, height: 640, touch: true },
  { width: 390, height: 844, touch: true, text200: true },
]

// Selectors are hints for inspection. No field values or page copy are exported.
function measure() {
  const selector = el => {
    const path = []
    while (el && el !== document.body && path.length < 5) {
      if (el.id) {
        path.unshift('#' + CSS.escape(el.id))
        break
      }
      const siblings = el.parentElement?.children
      const nth = siblings && siblings.length > 1 ? ':nth-child(' + (Array.from(siblings).indexOf(el) + 1) + ')' : ''
      path.unshift(el.localName + nth)
      el = el.parentElement
    }
    return path.join(' > ')
  }
  const visible = el => {
    const rect = el.getBoundingClientRect()
    const style = getComputedStyle(el)
    // A clipped, keyboard-only skip link has no pointer target until focused.
    if (style.clipPath === 'inset(50%)' || /^rect\(0px,? 0px,? 0px,? 0px\)$/.test(style.clip)) return false
    return rect.width > 0 && rect.height > 0 && style.visibility === 'visible'
      && !el.closest('[hidden],[inert]') && (!el.checkVisibility || el.checkVisibility({opacityProperty: true}))
  }
  const elements = query => [...document.querySelectorAll(query)].filter(visible)
  const controls = elements('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=switch],[role=checkbox]')
    .filter(el => !el.matches(':disabled,[aria-disabled=true]'))
  const targets = controls.map(el => {
    const rect = el.getBoundingClientRect()
    return { selector: selector(el), width: +rect.width.toFixed(2), height: +rect.height.toFixed(2) }
  })
  const min = target => Math.min(target.width, target.height)
  const clipped = elements('h1,h2,h3,h4,label,p,dt,dd,th,td,button,nav,a[href],dialog,summary').filter(el => {
    if (!el.clientWidth || el.clientWidth < 2) return false
    // Tight display type can have visible descenders beyond its line box.
    // Count vertical overflow only if the containing box constrains it.
    return el.scrollWidth > el.clientWidth + 2 ||
      (getComputedStyle(el).overflowY !== 'visible' && el.scrollHeight > el.clientHeight + 2)
  })
  const root = document.documentElement
  return {
    horizontalOverflowPx: Math.max(0, root.scrollWidth - root.clientWidth),
    missingAlt: elements('img:not([alt])').map(selector),
    inspectOverflow: clipped.map(selector),
    controls: targets.length,
    under24: targets.filter(target => min(target) < 24),
    between24And44: targets.filter(target => min(target) >= 24 && min(target) < 44).length,
  }
}

const browser = await playwright[engine].launch()
try {
  const output = []
  for (const { width, height, touch = false, text200 = false } of scenarios) {
    const context = await browser.newContext({
      viewport: { width, height }, hasTouch: touch, isMobile: touch && engine !== 'firefox',
      reducedMotion: touch ? 'reduce' : 'no-preference', acceptDownloads: false,
    })
    try {
      const page = await context.newPage()
      const response = await page.goto(url.href, { waitUntil: 'load', timeout: 30000 })
      if (!response?.ok()) throw new Error('HTTP ' + response?.status())
      if (text200) await page.addStyleTag({ content: 'html { font-size: 200% !important }' })
      await page.evaluate(async () => {
        await document.fonts.ready
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      })
      const report = await page.evaluate(measure)
      output.push({ width, height, touch, text200, ...report })
    } finally { await context.close() }
  }
  console.log(JSON.stringify({ engine, scenarios: output }, null, 2))
} finally { await browser.close() }
