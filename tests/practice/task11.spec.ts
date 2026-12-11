import {test} from "@playwright/test"
test("practice exercise", async({page})=>{
await page.goto("https://www.flipkart.com/")
await page.locator('//span[@role="button"]').click()
await page.locator('//input[@name="q"]').first().fill("Protein")
await page.waitForTimeout(2000)
await page.keyboard.press("Enter")
await page.locator('//div[text()="4★ & above"]').click()
await page.waitForTimeout(3000)
await page.screenshot({path:"Screenshot/flipkart.png"})
})