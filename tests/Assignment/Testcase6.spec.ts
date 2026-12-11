import {test} from "@playwright/test"
test("Test Case 6", async({page})=>{
await page.goto("https://demoapps.qspiders.com/")
await page.locator('//p[text()="UI Testing Concepts"]').click()
await page.getByPlaceholder("Enter your name").fill("Bharati Katyal")
await page.getByPlaceholder("Enter Your Email").fill("Bharati Katyal@gmail.com")
await page.getByPlaceholder("Enter your password").fill("admin@123")
await page.locator('//button[text()="Register"]').click()
})