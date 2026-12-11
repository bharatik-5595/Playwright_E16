import {test} from "@playwright/test"
test("is visible method", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator('input#twotabsearchtextbox').fill("protein")
await page.locator('//div[@id="sac-suggestion-row-1"]').first().waitFor()
let val= await page.locator('//div[@id="sac-suggestion-row-1"]').first().isVisible()
console.log(val);
})