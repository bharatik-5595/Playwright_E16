import {test} from "@playwright/test"
test("starts with",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator('input#twotabsearchtextbox').fill("watches")
await page.locator('input[type="submit"]').click()
await page.locator('//span[starts-with(text(),"Silicone Hampton Analog Blue")]').click()
})