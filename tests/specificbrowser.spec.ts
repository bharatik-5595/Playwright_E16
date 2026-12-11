import {test} from '@playwright/test';
test("browserspecific", async({page,browserName})=>{
    console.log(browserName);
    await page.goto("https://www.facebook.com/")
})