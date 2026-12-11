import {test} from "@playwright/test"
test("hardcodedwait", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.waitForTimeout(3000)
await page.locator('//input[@id="user-name"]').fill("standard_user")
await page.waitForTimeout(3000)
await page.locator('//input[@id="password"]').fill("secret_sauce")
await page.waitForTimeout(3000)
await page.locator('//input[@id="login-button"]').click()
await page.waitForTimeout(3000)
})
