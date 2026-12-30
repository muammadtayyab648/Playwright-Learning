import{test,expect} from '@playwright/test'
test("search for the input field", async ({page}) => {
    await page.goto('https://demoqa.com/automation-practice-form?utm_source=chatgpt.com')
    await expect(page.getByPlaceholder('First Name')).toBeVisible()
    await expect(page.getByPlaceholder('First Name')).toBeEnabled()
})