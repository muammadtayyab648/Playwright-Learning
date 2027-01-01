import {test,expect} from '@playwright/test'
test("Verify the element by its test ID", async ({page}) => {
    await page.goto('https://www.saucedemo.com/')
    await expect(page.getByRole('button',{name:'Login'})).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible()
})