import {test} from "@playwright/test"
test("Test Case 1", async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByPlaceholder("username").fill("Admin")
await page.getByPlaceholder("Password").fill("admin123")
await page.locator('//button[@type="submit"]').click()
})