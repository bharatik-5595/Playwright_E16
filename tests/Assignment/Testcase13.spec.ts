import {test} from "@playwright/test"
test("practice exercises", async({page})=>{
await page.goto("https://practice.expandtesting.com/dropdown")
await page.waitForTimeout(3000)
//Selecting by value
await page.locator("#dropdown").selectOption({value:"2"})
await page.waitForTimeout(3000)
//Selecting by label
await page.locator("#country").selectOption({label:"India"})
await page.waitForTimeout(3000)
//select by index value
await page.locator("#elementsPerPageSelect").selectOption({index:2})
await page.waitForTimeout(3000)
})