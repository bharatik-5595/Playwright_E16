import {test} from "@playwright/test"
test("Test Case 3", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByPlaceholder("username").fill("standard_user")
await page.getByPlaceholder("Password").fill("secret_sauce")
await page.locator('//input[@type="submit"]').click()
})