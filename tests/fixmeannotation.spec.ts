import {test} from '@playwright/test';
test("amazon",async({page})=>{
    await page.goto("https://www.amazon.in/")
})
test.fixme("flipkart",async({page})=>{
    await page.goto("sdtfgyu")
})