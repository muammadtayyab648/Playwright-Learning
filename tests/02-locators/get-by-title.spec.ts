import {test,expect} from '@playwright/test'
test("Verify the element by its title", async ({page}) => {
    await page.goto('https://playwright.dev/docs/locators')
    await expect(page.getByTitle('Direct link to Quick Guide')).toBeVisible()
})