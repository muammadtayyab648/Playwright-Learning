import {test, expect } from "@playwright/test";
test("Verify the username text is visible", async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login')
    await expect(page.getByText('Login Page')).toBeVisible();
    await expect(page.getByText('Username',{exact:true})).toBeVisible();


})