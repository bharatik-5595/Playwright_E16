// import {test} from  "@playwright/test"
// test("Auto waiting statements", async({page})=>{
// page.setDefaultTimeout(10000)
// await page.goto("https://demowebshop.tricentis.com/")
// await page.locator('input#pollanswers-').click({timeout:2000})
// })

// // import {test} from  "@playwright/test"
// // test("Auto waiting statements", async({page})=>{
// // page.setDefaultTimeout(10000)
// // await page.goto("https://demowebshop.tricentis.com/")
// // await page.locator('input#pollanswers-').click()
// // })

import {test} from "@playwright/test"
test.use({actionTimeout:7000})
test("auto wait 1", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('input#pollanswers-').click()
})
test("auto wait 2", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('input#pollanswers-1').click()
})

test("auto wait 3", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('input#pollanswers-1').click()
})
