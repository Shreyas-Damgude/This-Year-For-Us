import { test, expect } from '@playwright/test'

test('visitor can complete the complete story flow', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open the envelope' }).click()
  await page.getByRole('button', { name: 'Our 2026 ❤️' }).click()
  await expect(page.getByRole('button', { name: 'Open the storybook' })).toBeVisible()
  await page.getByRole('button', { name: 'Open the storybook' }).click()
  await page.getByRole('button', { name: 'Begin Our Story' }).click()

  await expect(page.getByRole('heading', { name: 'January' })).toBeVisible()
  for (let month = 0; month < 11; month += 1) {
    await page.getByRole('button', { name: 'Next', exact: true }).click()
  }
  await expect(page.getByRole('heading', { name: 'December' })).toBeVisible()
  await page.getByRole('button', { name: 'One Last Surprise ❤️' }).click()
  await expect(page.getByRole('button', { name: 'Skip recap' })).toBeVisible()
  await page.getByRole('button', { name: 'Skip recap' }).click()
  await expect(page.getByRole('heading', { name: "Wait... There's one more thing." })).toBeVisible()
  await page.getByRole('button', { name: 'Open Your Gift ❤️' }).click()
  await expect(page.getByRole('heading', { name: 'To My Favorite Person ❤️' })).toBeVisible({ timeout: 3000 })
  await page.getByRole('button', { name: 'One Promise for 2027 ❤️' }).click()
  await page.getByRole('button', { name: 'One Promise for 2027 ❤️' }).click()
  await expect(page.getByRole('button', { name: 'Relive Our Story' })).toBeVisible()
})
