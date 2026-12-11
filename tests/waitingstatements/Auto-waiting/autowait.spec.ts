import {test} from "@playwright/test"
//for all test blocks
test.use({actionTimeout:5000})
test ("autowait", async({page})=>{
//page.setDefaultTimeout(20000)
//particular test block
await page.goto("https://demoapps.qspiders.com/")
await page.locator('[id="name"]').fill("student")
//particular method
await page.locator('[type="submit"]').click({timeout:1000})
})
test ("autowait1", async({page})=>{
//page.setDefaultTimeout(20000)
await page.goto("https://demoapps.qspiders.com/")
await page.locator('[id="name"]').fill("student")
await page.locator('[type="submit"]').click({timeout:1000})
})