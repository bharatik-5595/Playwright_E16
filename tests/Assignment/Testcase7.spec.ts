import {test} from "@playwright/test"
test.use({actionTimeout:5000})
test("autowait 1", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator('//input[@id="user-name"]').fill("standard_user")
await page.locator('//input[@id="password"]').fill("secret_sauce")
await page.locator('//input[@id="login-button"]').click()
})
test("autowait 2", async({page})=>{
page.setDefaultTimeout(3000)
await page.goto("https://www.saucedemo.com/")
await page.locator('//input[@id="user-name"]').fill("standard_user")
await page.locator('//input[@id="password"]').fill("secret_sauce")
await page.locator('//input[@id="login-button"]').click()
})
test("autowait 3", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator('//input[@id="user-name"]').fill("standard_user")
await page.locator('//input[@id="password"]').fill("secret_sauce")
await page.locator('//input[@id="login-button"]').click({timeout:5000})
})