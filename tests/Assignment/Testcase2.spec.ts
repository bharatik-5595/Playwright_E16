import {test} from "@playwright/test"
test("Test Case 2", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator('input#twotabsearchtextbox').fill("Mobiles")
await page.locator('//input[@type="submit"]').click()
})