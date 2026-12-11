import {test} from "@playwright/test"
test("practice exercises", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
await page.waitForTimeout(3000)
//Selecting by value
await page.locator('//select[@id="select3"]').selectOption({value:"Canada"})
await page.waitForTimeout(3000)
//Selecting by label
await page.locator('//select[@id="select3"]').selectOption({label:"Germany"})
await page.waitForTimeout(3000)
//select by index value
await page.locator('//select[@id="select3"]').selectOption({index:7})
await page.waitForTimeout(3000)
//Selecting by value
await page.locator("#select5").selectOption({value:"Odisha"})
await page.waitForTimeout(3000)
//Selecting by label
await page.locator("#select5").selectOption({label:"Mizoram"})
await page.waitForTimeout(3000)
//select by index value
await page.locator("#select5").selectOption({index:11})
await page.waitForTimeout(3000)
})