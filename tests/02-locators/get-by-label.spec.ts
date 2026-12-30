import{test,expect} from '@playwright/test'
test("Verify username field is visible on login page", async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await expect(page.getByLabel('Username')).toBeVisible
})