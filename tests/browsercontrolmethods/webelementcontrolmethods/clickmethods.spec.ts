import {test} from "@playwright/test"
test ("click method", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
// await page.locator('//button[@type="submit"]').click()
await page.click('//button[@type="submit"]')
})