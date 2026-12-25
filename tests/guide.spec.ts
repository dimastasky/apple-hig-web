import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const localGuide = pathToFileURL(resolve('docs/guide.html')).href + '?lang=ru'

test('Локальный справочник охватывает все разделы, фильтрует и собирает запрос', async ({ page }) => {
  const network: string[] = []
  page.on('request', request => { if (request.url().startsWith('http')) network.push(request.url()) })
  await page.addInitScript(() => {
    // Exercise copying without modifying the system clipboard.
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (value: string) => { document.body.dataset.copied = value } },
    })
  })
  await page.goto(localGuide)
  const articles = page.locator('article:visible')
  await expect(articles).toHaveCount(158)
  const urls = await page.locator('a[href^="https://developer.apple.com/"]').evaluateAll(
    links => links.map(link => (link as HTMLAnchorElement).href))
  expect(new Set(urls).size).toBe(173)
  const counts = { 'getting-started': 9, foundations: 18, patterns: 25, components: 64, inputs: 13, technologies: 29 }
  for (const [section, count] of Object.entries(counts)) {
    await page.locator('[data-key="' + section + '"]').click()
    await expect(articles).toHaveCount(count)
  }
  await page.locator('[data-key=all]').click()
  const search = page.getByRole('searchbox')
  await search.fill('responsibility')
  await expect(articles).toHaveCount(1)
  await expect(page.getByText('Responsibility · ответственность')).toBeVisible()
  await search.fill('TEXT FIELDS')
  await page.locator('#text-fields input').check()
  await search.fill('фокус и выбор')
  await page.locator('#focus-and-selection input').check()
  await search.fill('ничего-не-найдётся')
  await expect(articles).toHaveCount(0)
  await page.getByRole('button', { name: 'Сбросить фильтры' }).click()
  await page.locator('[data-key=saved]').click()
  await expect(articles).toHaveCount(2)
  await page.locator('#compose').click()
  await expect(page.locator('[data-mode=detailed]')).toBeFocused()
  await page.locator('[data-mode=custom]').click()
  await page.locator('#task').fill('форму оплаты')
  await page.locator('dialog select').selectOption({ label: 'Спроектируй' })
  const prompt = await page.locator('#prompt').inputValue()
  expect(prompt).toContain('$apple-hig-web Спроектируй форму оплаты.')
  expect(prompt).toContain('(text-fields)')
  expect(prompt).toContain('(focus-and-selection)')
  await page.locator('#copy').click()
  await expect(page.locator('body')).toHaveAttribute('data-copied', prompt)
  await page.keyboard.press('Escape')
  await expect(page.locator('#compose')).toBeFocused()
  await page.locator('#text-fields input').uncheck()
  await expect(articles).toHaveCount(1)
  expect(network).toEqual([])
})

test('Узкий справочник работает в тёмной теме без доступа к буферу обмена', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }) })
  await page.goto(localGuide)
  await page.locator('#mobile-section').selectOption('components')
  await expect(page.locator('article:visible')).toHaveCount(64)
  await page.locator('#buttons input').check()
  await page.locator('#compose').click()
  await page.locator('#copy').click()
  await expect(page.locator('#copy-state')).toContainText('Текст выделен')
  const selected = await page.locator('#prompt').evaluate((node: HTMLTextAreaElement) => node.selectionEnd - node.selectionStart)
  expect(selected).toBeGreaterThan(50)
  await page.locator('#close').click()
  await page.locator('#mobile-section').selectOption('all')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('Все 13 сценариев копируют текст с дополнениями и темами в автономном режиме', async ({ context, page }) => {
  await context.setOffline(true)
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (value: string) => { document.body.dataset.copied = value } },
    })
  })
  await page.goto(localGuide)
  await page.locator('#buttons input').check()
  await page.locator('#compose').click()
  const select = page.locator('#scenario')
  const result = page.locator('#prompt')
  const expected = {
    detailed: ['Critical, High, Medium и Low', 'Повтори аудит', 'Этап 4. Проверка', 'TypeScript', 'страницу «/order»'],
    short: ['UI/UX-аудит', 'полный редизайн', 'визуальное качество', 'адаптивность', 'дизайн-систему', 'анимации', 'WCAG 2.2 AA', 'рефакторинг UI-компонентов'],
  }
  for (const [mode, samples] of Object.entries(expected)) {
    await page.locator('[data-mode=' + mode + ']').click()
    await expect(select.locator('option')).toHaveCount(samples.length)
    for (const [index, required] of samples.entries()) {
      await select.selectOption({ index })
      const key = await select.inputValue()
      if (key === 'new' || key === 'page') {
        await page.locator('#copy').click()
        await expect(page.locator('#task')).toBeFocused()
        await expect(page.locator('#copy-state')).toContainText('Заполните')
        await page.locator('#task').fill(key === 'new' ? 'трекера привычек' : '/order')
      }
      await expect(page.locator('#notes')).toHaveValue('')
      const notes = 'Ограничения ' + key + '\nОставь поиск и фильтры.'
      await page.locator('#notes').fill(notes)
      const prompt = await result.inputValue()
      expect(prompt.startsWith('$apple-hig-web')).toBeTruthy()
      expect(prompt).toContain(required)
      if (key === 'new') expect(prompt).toContain('трекера привычек')
      expect(prompt).toContain(notes)
      expect(prompt).toContain('(buttons)')
      expect(prompt).not.toContain('{задача}')
      await page.locator('#copy').click()
      await expect(page.locator('body')).toHaveAttribute('data-copied', prompt)
      await expect(page.locator('#copy-state')).toContainText('скопирован')
    }
  }
  await page.locator('[data-mode=detailed]').click()
  await select.selectOption('redesign')
  await expect(page.locator('#notes')).toHaveValue(/Ограничения redesign/)
  await page.locator('#topics').uncheck()
  await expect(result).not.toHaveValue(/\(buttons\)/)
})

test('Черновики, ручное редактирование и выбор сценария на телефоне', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(localGuide + '#generator')
  await expect(page.getByRole('dialog')).toBeVisible()
  const prompt = page.locator('#prompt')
  await page.locator('#notes').fill('Без изменения API')
  const original = await prompt.inputValue()
  await page.locator('#draft-mode').click()
  await expect(prompt).toBeEditable()
  const edited = original + '\nДобавь выводы для мобильного экрана.'
  await prompt.fill(edited)
  await page.locator('#scenario').selectOption('fix')
  await expect(prompt).not.toHaveValue(edited)
  await page.locator('#scenario').selectOption('audit')
  await page.keyboard.press('Escape')
  await page.locator('#compose').click()
  await expect(prompt).toHaveValue(edited)
  await page.locator('#draft-mode').click()
  await expect(prompt).toHaveValue(original)
  await page.locator('#draft-mode').click()
  await expect(prompt).toHaveValue(edited)
  for (const [width, height] of [[320, 640], [844, 390], [768, 1024], [1440, 900]]) {
    await page.setViewportSize({ width, height })
    for (const selector of ['dialog', '.composer']) {
      const overflow = await page.locator(selector).evaluate(node => node.scrollWidth - node.clientWidth)
      expect(overflow).toBeLessThanOrEqual(1)
    }
  }
})
