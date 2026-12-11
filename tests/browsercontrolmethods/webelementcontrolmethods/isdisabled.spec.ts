import {test} from  "@playwright/test"
test("is disabled method", async({page})=>{
await page.goto("https://shoppersstack.com/")
await page.getByAltText("iphone").first().click()
await page.locator('//input[@id="Check Delivery"]').fill("635810");
let ref= await page.locator('#Check').isDisabled()
console.log(ref);
await page.waitForTimeout(3000)
console.log(await page.locator('#Check').isDisabled());
})