import {test} from "@playwright/test"
test("Auto waiting statements", async({page})=>{
await page.setDefaultTimeout(10000)
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('#pollanswers-').click()
})