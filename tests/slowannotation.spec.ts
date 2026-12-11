import {test} from '@playwright/test';
test("demo1", async({page})=>{
    test.slow()
   await page.goto("https://www.amazon.in/")
})