import {test} from "@playwright/test"
test("Creating page", async({browser})=>{
let context=await browser.newContext()
let page1=await context.newPage()
let page2=await context.newPage()
await page1.goto("https://www.myntra.com/")
await page2.goto("https://www.instagram.com/")
})