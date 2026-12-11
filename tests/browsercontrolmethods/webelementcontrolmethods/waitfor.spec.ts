import {test} from "@playwright/test"
test("wait for method", async({page})=>{
await page.goto('https://demowebshop.tricentis.com/')
await page.locator('input#small-searchterms').waitFor({state:"visible",timeout:5000})
})