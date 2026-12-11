import {test} from "@playwright/test"
test("uncheck method", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('//a[text()="Build your own cheap computer"]/../..//input').click()
await page.waitForTimeout(3000)
await page.locator('input#product_attribute_72_8_30_93').check();
await page.waitForTimeout(3000)
await page.locator('input#product_attribute_72_8_30_93').uncheck();
await page.waitForTimeout(3000)
})