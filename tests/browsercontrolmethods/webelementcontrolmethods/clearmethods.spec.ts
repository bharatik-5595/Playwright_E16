import {test} from "@playwright/test"
test("clear method", async({page})=>{
await page.goto("https://crm.csaconnect.net/")
let usernametextfield=await page.locator('//input[@value="admin" and @name="username"]')
await page.waitForTimeout(3000)
await usernametextfield.clear()
await page.waitForTimeout(3000)
await usernametextfield.type("Sample")
await page.waitForTimeout(3000)
})

