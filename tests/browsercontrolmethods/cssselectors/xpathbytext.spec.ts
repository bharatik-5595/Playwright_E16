import {test} from "@playwright/test"
test("locating element using xpathbytext",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator('//input[@id="username"]').fill ("student");
await page.locator('//input[@name="password"]').fill("Password123");
await page.locator('//button[.="Submit"]').click()
})