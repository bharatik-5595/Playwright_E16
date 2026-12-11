import {test} from "@playwright/test"
test("cssselector",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator("//input[@name='username']").fill ("student");
await page.locator('//input[@name="password"]').fill("Password123");
await page.locator('//button[@class="btn"]').click()
})