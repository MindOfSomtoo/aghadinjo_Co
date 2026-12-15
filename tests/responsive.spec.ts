import { expect, test } from '@playwright/test'

const viewports = [320, 375, 390, 414, 768, 1024, 1440, 1920, 2560]

for (const width of viewports) {
  test(`layout has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 })
    await page.goto('/')
    await expect(page.locator('.hero')).toBeVisible()
    await expect(page.locator('.portrait-frame img')).toHaveJSProperty('complete', true)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(1)
    await page.screenshot({ path: `test-results/layout-${width}.png`, fullPage: true })
  })
}

test('mobile navigation opens, selects, closes, and supports Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const toggle = page.locator('.menu-button')
  await expect(toggle).toHaveAttribute('aria-label', 'Open menu')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: /Expertise/ }).click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
})

test('contact links are tappable and portrait fallback is local', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('a[href^="tel:"]').first()).toBeVisible()
  await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible()
  await expect(page.locator('.floating-whatsapp')).toHaveAttribute('href', /^https:\/\/wa\.me\//)
  const source = await page.locator('.portrait-frame img').getAttribute('src')
  expect(source).toContain('founder-placeholder.webp')
  expect(source).not.toContain('http')
})

test('service and people cards reflow and long names wrap', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await page.goto('/')
  await expect(page.locator('.practice-card')).toHaveCount(4)
  await expect(page.locator('.person-card')).toHaveCount(4)
  const nameOverflow = await page.locator('.person-info h3').evaluateAll(nodes => nodes.some(node => node.scrollWidth > node.clientWidth + 1))
  expect(nameOverflow).toBe(false)
})

test('portrait falls back locally when the primary image fails', async ({ page }) => {
  await page.goto('/')
  const portrait = page.locator('.portrait-frame img')
  await portrait.evaluate((image: HTMLImageElement) => { image.src = './images/hero/missing-founder.webp' })
  await expect(portrait).toHaveAttribute('src', /founder-placeholder\.webp$/)
  expect(await portrait.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
})

test('long brand and associate names do not break the mobile layout', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await page.goto('/')
  await page.locator('.brand-copy strong').first().evaluate(element => { element.textContent = 'Grayham Ekejiuba International Legal Practitioners and Associates' })
  await page.locator('.person-info h3').nth(1).evaluate(element => { element.textContent = 'Amaka Ifeanyichukwu Obi-Okonkwo' })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(1)
})
