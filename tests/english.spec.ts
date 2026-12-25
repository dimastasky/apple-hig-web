import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const guide = pathToFileURL(resolve('docs/guide.html')).href

test('English is the offline default and all 16 actions produce usable prompts', async ({ context, page }) => {
  await context.setOffline(true)
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (value: string) => { document.body.dataset.copied = value } },
    })
  })
  await page.goto(guide)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('article:visible')).toHaveCount(158)
  const originals = page.locator('a[href^="https://developer.apple.com/"]')
  expect(new Set(await originals.evaluateAll(links => links.map(link => link.getAttribute('href')))).size).toBe(173)
  await expect(page.locator('body')).not.toContainText(/[А-Яа-я]/)
  await page.getByRole('searchbox').fill('responsibility')
  await expect(page.locator('article:visible')).toHaveCount(1)
  await expect(page.locator('details li')).toHaveCount(8)
  await page.locator('#design-principles input').check()
  await page.locator('#compose').click()
  const select = page.locator('#scenario')
  for (const [mode, count] of Object.entries({ detailed: 5, short: 8, custom: 3 })) {
    await page.locator('[data-mode=' + mode + ']').click()
    await expect(select.locator('option')).toHaveCount(count)
    for (let i = 0; i < count; i++) {
      await select.selectOption({ index: i })
      if (await page.locator('#task').isVisible()) {
        if (mode === 'detailed') {
          await page.locator('#copy').click()
          await expect(page.locator('#task')).toBeFocused()
          await expect(page.locator('#copy-state')).toContainText('Fill in')
        }
        await page.locator('#task').fill('the booking form')
      }
      await page.locator('#notes').fill('Keep the API. Test zoom.')
      const text = await page.locator('#prompt').inputValue()
      expect(text).toMatch(/^\$apple-hig-web\s/)
      expect(text).not.toMatch(/[А-Яа-я]|\{task\}/)
      expect(text).toContain('Keep the API. Test zoom.')
      expect(text).toContain('Design principles (design-principles)')
      await page.locator('#copy').click()
      await expect(page.locator('body')).toHaveAttribute('data-copied', text)
      await expect(page.locator('#copy-state')).toHaveText('Prompt copied.')
    }
  }
})

test('Switch language in either view without losing selections or mixing drafts', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto(guide)
  await page.getByRole('searchbox').fill('Text fields')
  await page.locator('#text-fields input').check()
  await page.locator('header .language').click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.locator('#text-fields input')).toBeChecked()
  await expect(page.getByRole('searchbox')).toHaveValue('Text fields')
  await page.locator('#compose').click()
  await page.locator('#scenario').selectOption('page')
  await page.locator('#task').fill('/billing')
  await page.locator('#notes').fill('Keep $& and <strong> as typed')
  await page.locator('#draft-mode').click()
  await page.locator('#prompt').fill('Моя отдельная версия')
  await page.locator('dialog .language').click()
  await expect(page.locator('dialog .language')).toBeFocused()
  await expect(page.locator('#scenario')).toHaveValue('page')
  await expect(page.locator('#prompt')).toHaveValue(/Review and redesign the page “\/billing”/)
  await expect(page.locator('#prompt')).toHaveValue(/Keep \$& and <strong> as typed/)
  await expect(page.locator('#prompt')).toHaveValue(/Text fields \(text-fields\)/)
  await page.locator('#draft-mode').click()
  await page.locator('#prompt').fill('English draft')
  await page.locator('dialog .language').click()
  await expect(page.locator('#prompt')).toHaveValue('Моя отдельная версия')
  await page.locator('dialog .language').click()
  await expect(page.locator('#prompt')).toHaveValue('English draft')
  await page.keyboard.press('Escape')
  await expect(page.locator('#compose')).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.reload()
  await page.locator('#compose').click()
  await expect(page.locator('#notes')).toHaveValue('')
})
