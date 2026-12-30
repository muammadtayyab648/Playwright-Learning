import {test,expect} from '@playwright/test'
test("Verifying and Clicking the login button", async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login')
    await expect(page.getByRole('button',{name:'Login'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Login'})).toBeEnabled();
    await page.getByRole('button',{name:'Login'}).click();
    
    

})