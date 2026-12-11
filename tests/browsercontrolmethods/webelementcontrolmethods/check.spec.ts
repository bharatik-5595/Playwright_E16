import {test} from "@playwright/test"
test("check method", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('#pollanswers-2').check()
})