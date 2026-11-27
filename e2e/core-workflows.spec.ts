import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('resolution progress survives a page refresh', async ({ page }) => {
  await page.getByRole('link', { name: 'Resolutions', exact: true }).click()
  await page.getByRole('link', { name: 'New resolution' }).click()
  await page.getByLabel('Title').fill('Read twelve books')
  await page.getByLabel('Unit').fill('books')
  await page.getByLabel('Target').fill('12')
  await page.getByRole('button', { name: 'Save resolution' }).click()
  await page.getByLabel('Amount').fill('3')
  await page.getByLabel('Note').fill('January reading')
  await page.getByRole('button', { name: 'Add entry' }).click()
  await expect(page.getByText('3 of 12 books')).toBeVisible()
  await page.reload()
  await expect(page.getByText('3 of 12 books')).toBeVisible()
  await expect(page.getByText('January reading')).toBeVisible()
})

test('a habit can be checked and unchecked for today', async ({ page }) => {
  await page.getByRole('link', { name: 'Habits' }).click()
  await page.getByLabel('Habit name').fill('Stretch')
  await page.getByRole('button', { name: 'Add habit' }).click()
  const checkbox = page.getByRole('checkbox', { name: 'Complete Stretch today' })
  await checkbox.check()
  await expect(checkbox).toBeChecked()
  await expect(checkbox).toBeEnabled()
  await page.reload()
  await expect(page.getByRole('checkbox', { name: 'Complete Stretch today' })).toBeChecked()
  await page.getByRole('link', { name: 'Today' }).click()
  const dashboardCheck = page.getByRole('checkbox', { name: 'Complete Stretch today' })
  await dashboardCheck.uncheck()
  await expect(dashboardCheck).not.toBeChecked()
})
