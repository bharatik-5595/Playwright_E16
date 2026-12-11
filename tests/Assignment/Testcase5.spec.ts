import {test} from "@playwright/test"
test("Test Case 5", async ({page})=>{
await page.goto("https://shoppersstack.com/")
await page.locator('//span[normalize-space(text())="Apple AirPods (2nd Generation)"]').click()
await page.locator('//span[normalize-space(text())="Apple AirPods (2nd Generation)"]/../..//button[@type="button"]').click()
})