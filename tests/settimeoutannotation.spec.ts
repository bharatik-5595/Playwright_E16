import {test} from '@playwright/test';
test("timeout", async({page})=>{
    await page.goto("https://www.facebook.com/")
    test.setTimeout(5000);
})