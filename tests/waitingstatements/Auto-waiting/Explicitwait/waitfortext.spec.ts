import {test} from "@playwright/test"
test("wait for text", async({browser})=>{
let context= await browser.newContext()
let page=await context.newPage()
await page.goto('https://www.amazon.in/')
await page.locator('input#twotabsearchtextbox').fill("shoes")
await page.locator('//div[@role="button"]',{hasText:"for men sports"}).first().waitFor({timeout:3000})
let text=await page.locator('//div[@role="row"]').allTextContents()
console.log(text);
})