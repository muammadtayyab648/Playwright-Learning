import {test, expect} from '@playwright/test'
test('Verify  image using alt txt', async ({page}) => {
    await page.goto('https://profile.w3schools.com/')
    await expect(page.getByAltText('W3Schools')).toBeVisible()
})