import {test} from '@playwright/test';
test("goto",async({browser})=>{
let context=await browser.newContext() 
let page=await context.newPage();
await page.goto("https://www.myntra.com/")
})