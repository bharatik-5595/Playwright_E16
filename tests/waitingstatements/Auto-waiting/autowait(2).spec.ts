import {test} from "@playwright/test"
test("Auto waiting statements", async({page})=>{
page.setDefaultTimeout(10000)
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('#pollanswers-').click()
})
test("Auto waiting statements1", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('#pollanswers-').click()
})